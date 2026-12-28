// Classifica di TCHOUK ("Per sport", "Sul serio" e Rimini). Incolla tutto in Estensioni > Apps Script del tuo foglio Google.
const SCHEDE = { carriera: "Classifica", serio: "Sul serio", rimini: "Rimini" }; // le schede si creano da sole
const QUANTI = 20;
const TEMPO = "Quanto giocano"; // scheda che leggi solo tu: tempo totale e partite di ogni telefono
const AGGIUNTE = "Parole vietate"; // scheda dove puoi aggiungere altre parole, una per riga
// Nomi non ammessi, scritti senza accenti e senza lettere doppie
const DENTRO = ["stronz", "merd", "coglion", "fancul", "putan", "froci", "richion", "culaton", "bastard", "pompin", "cazon", "cazat", "porcodio", "diocane", "dioporco", "porcamadon", "madonaput", "hitler", "musolini", "fuck", "bitch", "ashole"]; // anche in mezzo a una parola
const INTERE = ["cazo", "cazi", "culo", "culi", "figa", "fica", "minchia", "minchione", "troia", "troie", "zocola", "bochino", "scopare", "tete", "negro", "negra", "niga", "niger", "nazi", "nazista", "shit", "dick", "pusy", "porn", "porno", "mongoloide", "handicapato"]; // solo da sole

function doGet(e) {
  const gara = quale(e && e.parameter && e.parameter.gara);
  return rispondi({ ok: true, gara: gara, top: migliori(foglio(gara)) });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const d = JSON.parse(e.postData.contents);
    const nome = String(d.nome || "").replace(/[^\p{L}\p{N} _.!-]/gu, "").replace(/^[-\s.]+/, "").trim().slice(0, 14);
    const punti = Number(d.punti), livello = Number(d.livello);
    const gara = quale(d.gara), rimini = gara === "rimini"; // qui non c'è il livello
    const valido = rimini ? punti <= 1000 : Number.isInteger(livello) && livello >= 1 && livello <= 100 && punti <= livello * 1600;
    if (!nome || !Number.isInteger(punti) || punti < 1 || !valido) {
      return rispondi({ ok: false, errore: "Dati non validi" });
    }
    if (uguale(nome).length < 3) return rispondi({ ok: false, errore: "corto" });
    if (vietato(nome, aggiunte())) return rispondi({ ok: false, errore: "nome" });
    // Il nome è di chi lo usa per primo: lo riconosce il codice del suo telefono, in tutte e tre le classifiche.
    // Per liberare un nome (telefono nuovo) basta svuotare la casella "Codice" nelle sue righe.
    const codice = String(d.codice || "").replace(/[^a-z0-9]/g, "").slice(0, 40);
    if (occupato(nome, codice)) return rispondi({ ok: false, errore: "occupato" });
    const f = foglio(gara);
    const righe = f.getDataRange().getValues();
    let r = -1;
    for (let i = 1; i < righe.length; i++) {
      if (uguale(righe[i][0]) === uguale(nome)) { r = i; break; }
    }
    // Una riga per giocatore: resta solo il punteggio migliore
    if (r < 0 || punti > Number(righe[r][1])) {
      const n = r < 0 ? righe.length + 1 : r + 1;
      f.getRange(n, 1).setNumberFormat("@");
      f.getRange(n, 1, 1, 5).setValues([[nome, punti, rimini ? "" : livello, new Date(), codice]]);
    } else if (!righe[r][4]) {
      f.getRange(r + 1, 5, 1, 1).setValues([[codice]]);
    }
    segnaTempo(nome, codice, Number(d.secondi), Number(d.partite));
    SpreadsheetApp.flush();
    return rispondi({ ok: true, gara: gara, top: migliori(f) });
  } catch (err) {
    return rispondi({ ok: false, errore: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function quale(g) {
  return SCHEDE.hasOwnProperty(g) ? g : "carriera";
}

function foglio(gara) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let f = ss.getSheetByName(SCHEDE[gara]);
  if (!f) {
    f = ss.insertSheet(SCHEDE[gara]);
    f.appendRow(gara === "rimini" ? ["Nome", "Punti", "", "Data", "Codice"] : ["Nome", "Punti", "Livello", "Data", "Codice"]);
  }
  return f;
}

// Una riga per telefono. Il gioco manda i totali da sempre, quindi qui si sostituiscono e non si sommano
function segnaTempo(nome, codice, secondi, partite) {
  if (!codice || !Number.isInteger(secondi) || !Number.isInteger(partite) || secondi < 1 || partite < 1 || secondi > 3e7 || partite > 1e6) return;
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let f = ss.getSheetByName(TEMPO);
  if (!f) {
    f = ss.insertSheet(TEMPO);
    f.appendRow(["Nome", "Tempo totale", "Partite", "Ultimo salvataggio", "Codice"]);
  }
  const righe = f.getDataRange().getValues();
  let n = righe.findIndex((r, i) => i > 0 && String(r[4]) === codice) + 1;
  if (!n) n = righe.length + 1;
  f.getRange(n, 1).setNumberFormat("@");
  f.getRange(n, 2).setNumberFormat("[h]:mm:ss"); // ore:minuti:secondi
  f.getRange(n, 1, 1, 5).setValues([[nome, secondi / 86400, partite, new Date(), codice]]);
}

// "Marco B", "marco b" e "MarcoB" sono lo stesso nome
const uguale = n => String(n).toLowerCase().normalize("NFD").replace(/[^\p{L}\p{N}]/gu, "");

function occupato(nome, codice) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  return Object.values(SCHEDE).some(scheda => {
    const f = ss.getSheetByName(scheda);
    return f && f.getDataRange().getValues().slice(1).some(r => uguale(r[0]) === uguale(nome) && r[4] && String(r[4]) !== codice);
  });
}

// Riconosce le parolacce anche con accenti, numeri al posto delle lettere, lettere ripetute o staccate
function vietato(nome, altre) {
  const base = String(nome).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const cifre = { "0": "o", "1": "i", "3": "e", "4": "a", "5": "s", "7": "t", "8": "b", "!": "i" };
  const intere = INTERE.concat(altre || []);
  return [base.replace(/[0134578!]/g, c => cifre[c]), base.replace(/[0-9!]/g, "")].some(t => {
    const parole = t.split(/[^a-z]+/).filter(String).map(unisci), tutto = unisci(parole.join(""));
    return parole.some(p => intere.includes(p) || DENTRO.some(v => p.includes(v))) || intere.includes(tutto) || DENTRO.some(v => tutto.startsWith(v));
  });
}
const unisci = p => p.replace(/(.)\1+/g, "$1"); // "caaazzo" diventa "cazo"

function aggiunte() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let f = ss.getSheetByName(AGGIUNTE);
  if (!f) {
    f = ss.insertSheet(AGGIUNTE);
    f.appendRow(["Scrivi qui sotto altre parole vietate, una per riga"]);
  }
  return f.getDataRange().getValues().slice(1)
    .map(r => unisci(String(r[0]).toLowerCase().normalize("NFD").replace(/[^a-z]/g, ""))).filter(String);
}

function migliori(f) {
  const altre = aggiunte();
  return f.getDataRange().getValues().slice(1)
    .filter(r => r[0] !== "" && Number(r[1]) > 0 && !vietato(r[0], altre))
    .map(r => ({ nome: String(r[0]), punti: Number(r[1]), livello: Number(r[2]) }))
    .sort((a, b) => b.punti - a.punti)
    .slice(0, QUANTI);
}

function rispondi(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
