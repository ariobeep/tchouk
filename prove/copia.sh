#!/bin/bash
# Prepara una cartella di prova con una copia del gioco scollegata dalla classifica vera.
# Uso: bash prove/copia.sh /percorso/cartella
set -e
[ -n "$1" ] || { echo "manca la cartella"; exit 1; }
Q="$(cd "$(dirname "$0")" && pwd)"; mkdir -p "$1"
sed 's#^const URL_CLASSIFICA = "[^"]*"#const URL_CLASSIFICA = ""#' "$Q/../index.html" > "$1/prova.html"
grep -q '^const URL_CLASSIFICA = ""' "$1/prova.html" || { rm -f "$1/prova.html"; echo "copia non scollegata: mi fermo"; exit 1; }
cp "$1/prova.html" "$1/sito.html"; cp "$1/prova.html" "$1/rec.html"; cp "$Q/logo_rit.png" "$1/"
echo "pronta"
