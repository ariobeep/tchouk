// Classifica di TCHOUK (carriera e Rimini). Incolla tutto in Estensioni > Apps Script del tuo foglio Google.
const NOME_FOGLIO = "Classifica";
const NOME_RIMINI = "Rimini"; // la scheda si crea da sola
const QUANTI = 20;

function doGet(e) {
  const rimini = !!(e && e.parameter && e.parameter.gara === "rimini");
  return rispondi({ ok: true, gara: rimini ? "rimini" : "carriera", top: migliori(foglio(rimini)) });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const d = JSON.parse(e.postData.contents);
    const nome = String(d.nome || "").replace(/[^\p{L}\p{N} _.!-]/gu, "").replace(/^[-\s.]+/, "").trim().slice(0, 14);
    const punti = Number(d.punti), livello = Number(d.livello);
    const rimini = d.gara === "rimini"; // qui i punti sono i tiri segnati di fila
    const valido = rimini ? punti <= 1000 : Number.isInteger(livello) && livello >= 1 && livello <= 100 && punti <= livello * 1600;
    if (!nome || !Number.isInteger(punti) || punti < 1 || !valido) {
      return rispondi({ ok: false, errore: "Dati non validi" });
    }
    const f = foglio(rimini);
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
    return rispondi({ ok: true, gara: rimini ? "rimini" : "carriera", top: migliori(f) });
  } catch (err) {
    return rispondi({ ok: false, errore: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function foglio(rimini) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let f = ss.getSheetByName(rimini ? NOME_RIMINI : NOME_FOGLIO);
  if (!f) {
    f = ss.insertSheet(rimini ? NOME_RIMINI : NOME_FOGLIO);
    f.appendRow(rimini ? ["Nome", "Di fila", "", "Data"] : ["Nome", "Punti", "Livello", "Data"]);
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
