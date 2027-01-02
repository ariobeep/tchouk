# Prove di TCHOUK

Servono Node e Playwright con Chromium. Le prove usano sempre una copia scollegata dalla classifica vera.

    Q=/percorso/di/una/cartella/temporanea
    bash prove/copia.sh $Q          # sempre per primo, e dopo ogni modifica

## A ogni modifica
- `node prove/flussi.js $Q`: menu, salvataggi, classifica finta. Deve finire con `errori []`.
- `node prove/schermate.js $Q 360 640` (e 390 740): tutti i livelli. Deve finire con `errori []`, "anomalie 0" e "scorre 0".

## Solo per la parte toccata
Uso: `node prove/NOME.js $Q`
- `conteggio` e `conteggio-livelli` (numeri nel foglio), `chiara`, `crediti`, `titoli-di-coda`, `salvataggio`, `record`, `frasi`, `difensori`, `over40`
- `pioggia`: Rimini. Per gli avvisi: `node prove/avvisi-rimini.js $Q prova.html`

## Difficoltà
- `node prove/giocatore-finto-rimini.js bravo 0_0.65 20 $Q/prova.html` (medio, bravo, esperto): media dei punti a Rimini.
- `node prove/giocatore-finto.js medio 20 '{"5":{}}' x $Q/prova.html` (scarso, medio, bravo): vittorie nel livello interno 5. Tra le graffe si provano valori diversi, per esempio `{"vel":1}`.

## Immagini da mandare
`immagine-57`, `immagini-gara` (Rimini, Asti, Kaohsiung), `immagine-tutti`, `elenco-battute` (PDF). I file escono in `$Q`.

Dopo la pubblicazione, confrontare la pagina online con index.html: il sito impiega circa un minuto.
