// Classifica di TCHOUK ("Per sport", "Sul serio" e Rimini). Incolla tutto in Estensioni > Apps Script del tuo foglio Google.
const SCHEDE = { carriera: "Classifica", serio: "Sul serio", rimini: "Rimini" }; // le schede si creano da sole
const QUANTI = 20;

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
    const gara = quale(d.gara), rimini = gara === "rimini"; // qui i punti sono i tiri segnati di fila
    const valido = rimini ? punti <= 1000 : Number.isInteger(livello) && livello >= 1 && livello <= 100 && punti <= livello * 1600;
    if (!nome || !Number.isInteger(punti) || punti < 1 || !valido) {
      return rispondi({ ok: false, errore: "Dati non validi" });
    }
    const f = foglio(gara);
    const righe = f.getDataRange().getValues();
    let r = -1;
    for (let i = 1; i < righe.length; i++) {
      if (String(righe[i][0]).toLowerCase() === nome.toLowerCase()) { r = i; break; }
    }
    // Una riga per giocatore: resta solo il punteggio migliore
    if (r < 0 || punti > Number(righe[r][1])) {
      const n = r < 0 ? righe.length + 1 : r + 1;
      f.getRange(n, 1).setNumberFormat("@");
      f.getRange(n, 1, 1, 4).setValues([[nome, punti, rimini ? "" : livello, new Date()]]);
      SpreadsheetApp.flush();
    }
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
    f.appendRow(gara === "rimini" ? ["Nome", "Di fila", "", "Data"] : ["Nome", "Punti", "Livello", "Data"]);
  }
  return f;
}

function migliori(f) {
  return f.getDataRange().getValues().slice(1)
    .filter(r => r[0] !== "" && Number(r[1]) > 0)
    .map(r => ({ nome: String(r[0]), punti: Number(r[1]), livello: Number(r[2]) }))
    .sort((a, b) => b.punti - a.punti)
    .slice(0, QUANTI);
}

function rispondi(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
