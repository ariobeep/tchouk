// Classifica di TCHOUK ("Per sport", "Sul serio" e Rimini). Incolla tutto in Estensioni > Apps Script del tuo foglio Google.
const SCHEDE = { carriera: "Classifica", serio: "Sul serio", rimini: "Rimini" }; // le schede si creano da sole
const SCRIPT = 4; // alzarlo a ogni modifica di questo file: aprendo l'indirizzo si vede quale script è attivo
const QUANTI = 50; // quanti nomi si vedono
const CONTEGGI = ["aperture", "carriera", "serio", "rimini"]; // le colonne della scheda "Partite", dopo il giorno
const TITOLI = ["Giorno", "Aperture", "Carriere Per sport", "Carriere Sul serio", "Rimini", "In tutto"];
const PER_SPORT = ["Primo allenamento", "Serie B", "Serie A", "EWC", "Torneo di Ginevra", "Mondiali"];
const SUL_SERIO = ["Dimostrazione di tchoukball", "Oratorio", "Torneo precampionato", "Serie A, giornata 1", "Winy Christmas", "Serie A, giornata 2", "EWC", "Serie A, play-off", "Torneo sotto le Stelle", "Mondiali"];
const LIVELLI = { 40: ["Livello segreto", "Europei Over 40"] }; // il numero interno del gioco: 0-5, 20-29 e 40
PER_SPORT.forEach((n, i) => LIVELLI[i] = ["Per sport", (i + 1) + ". " + n]);
SUL_SERIO.forEach((n, i) => LIVELLI[20 + i] = ["Sul serio", (i + 1) + ". " + n]);
const AGGIUNTE = "Parole vietate"; // scheda dove puoi aggiungere altre parole, una per riga
// Nomi non ammessi, scritti senza accenti e senza lettere doppie
const DENTRO = ["stronz", "merd", "coglion", "fancul", "putan", "froci", "richion", "culaton", "bastard", "pompin", "cazon", "cazat", "porcodio", "diocane", "dioporco", "porcamadon", "madonaput", "hitler", "musolini", "fuck", "bitch", "ashole"]; // anche in mezzo a una parola
const INTERE = ["cazo", "cazi", "culo", "culi", "figa", "fica", "minchia", "minchione", "troia", "troie", "zocola", "bochino", "scopare", "tete", "negro", "negra", "niga", "niger", "nazi", "nazista", "shit", "dick", "pusy", "porn", "porno", "mongoloide", "handicapato"]; // solo da sole

function doGet(e) {
  const gara = quale(e && e.parameter && e.parameter.gara);
  return rispondi({ ok: true, script: SCRIPT, gara: gara, top: migliori(foglio(gara)) });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const d = JSON.parse(e.postData.contents);
    if (ESITI.hasOwnProperty(d.conta)) return rispondi({ ok: segnaLivello(d.livello, d.conta) });
    if (d.conta) return rispondi({ ok: segna(String(d.conta)) });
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
    SpreadsheetApp.flush();
    return rispondi({ ok: true, gara: gara, top: migliori(f) });
  } catch (err) {
    return rispondi({ ok: false, errore: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// Scheda "Livelli": com'è andato ogni livello, senza nomi né codici. Tentativi, superato e perso contano solo finché
// su quel telefono il livello non è mai stato superato: dopo, ogni volta conta solo come "rifatto"
const COLONNE = ["Carriera", "Livello", "Tentativi", "Superato", "Perso", "Interrotto", "Riuscita", "Rifatto"];
const ESITI = { tentativo: 2, vinto: 3, perso: 4, rifatto: 7 }; // in quale colonna si conta
function segnaLivello(n, cosa) {
  const l = Number.isInteger(n) && LIVELLI[n];
  if (!l) return false;
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const f = ss.getSheetByName("Livelli") || ss.insertSheet("Livelli");
  let righe = f.getDataRange().getValues();
  if (righe[0][2] !== COLONNE[2]) { // scheda nuova, o con le colonne di prima: si riparte da zero
    const ordine = [0, 1, 2, 3, 4, 5, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 40];
    righe = [COLONNE].concat(ordine.map(i => [LIVELLI[i][0], LIVELLI[i][1], 0, 0, 0, 0, "", 0]));
    f.getRange(1, 1, righe.length, 8).setValues(righe);
  }
  let r = righe.findIndex((q, i) => i > 0 && q[0] === l[0] && q[1] === l[1]);
  if (r < 0) r = righe.length;
  const q = (righe[r] || []).slice(0, 8);
  for (let i = 2; i < 8; i++) q[i] = Number(q[i]) || 0;
  q[0] = l[0]; q[1] = l[1];
  q[ESITI[cosa]]++;
  q[5] = Math.max(0, q[2] - q[3] - q[4]); // interrotto: né superato né perso
  q[6] = q[3] + q[4] ? Math.round(q[3] / (q[3] + q[4]) * 100) + "%" : "";
  f.getRange(r + 1, 1, 1, 8).setValues([q]);
  SpreadsheetApp.flush();
  return true;
}

// Scheda "Partite": una riga al giorno con aperture, carriere iniziate e partite a Rimini, senza nomi né codici
function segna(cosa) {
  const c = CONTEGGI.indexOf(cosa);
  if (c < 0) return false;
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let f = ss.getSheetByName("Partite");
  if (!f) {
    f = ss.insertSheet("Partite");
    f.appendRow(TITOLI);
  }
  const oggi = Utilities.formatDate(new Date(), "Europe/Rome", "yyyy-MM-dd");
  const righe = f.getDataRange().getValues();
  if (righe[0][2] !== TITOLI[2]) f.getRange(1, 1, 1, 6).setValues([TITOLI]); // i titoli di prima contavano i livelli
  let r = righe.length - 1;
  while (r > 0 && String(righe[r][0]) !== oggi) r--;
  const v = r > 0 ? righe[r].slice(1, 5).map(Number) : [0, 0, 0, 0];
  v[c]++;
  const n = r > 0 ? r + 1 : righe.length + 1;
  f.getRange(n, 1).setNumberFormat("@"); // il giorno resta testo, così si ritrova
  f.getRange(n, 1, 1, 6).setValues([[oggi].concat(v, v[1] + v[2] + v[3])]);
  SpreadsheetApp.flush();
  return true;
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
