# TCHOUK: istruzioni per chi ci lavora

## Come parlare con me
- In italiano, frasi brevi, senza termini tecnici.

## Il progetto
- index.html è tutto il gioco, in un solo file.
- classifica.gs è lo script per la classifica su Google Fogli.
  Rifiuta i nomi con parolacce; altre parole si aggiungono nella scheda "Parole vietate" del foglio.
  Nomi: almeno tre lettere o numeri, e ognuno è del primo telefono che lo usa ("tchouk-codice" nel gioco,
  colonna "Codice" nel foglio). Per liberare un nome si svuota quella casella.
- Il gioco è online su https://ariobeep.github.io/tchouk/ :
  quello che si carica su "main" lo vedono subito tutti.

## A ogni modifica
- Provare il gioco su schermo da telefono (360x640 e 390x740).
- Alzare di uno il numero in VERSIONE (2.0, 2.1... 2.99, 2.100, 2.101...).
  La 3.0 è riservata a qualcosa di grosso.
- Modifiche piccole: caricarle direttamente.
- Modifiche grandi: prima l'anteprima, poi aspettare il mio ok.
- Non cambiare i nomi dei salvataggi ("sbam-...", "tchouk-..."):
  chi ha già giocato perderebbe record e livelli.

## Regole del gioco
- Pannello e aiuto alla mira uguali in tutti i livelli.
- Poche scritte durante i tiri, solo in alto,
  e niente tra la palla e il pannello.
- Niente medaglie, scelta del personaggio, cani,
  tempi supplementari o pannello che gira.
- Niente scritte sulle maglie, tranne quelle già presenti.
- Chi difende ha il numero, ma non in spiaggia e nei tornei (restano il 15 di Saronno e il 892; a Ginevra il 3, biondo con i capelli mossi e la fascia, l'11, mora con la coda alta di lato e bassa di statura, e il 23, senza capelli, di pelle chiara e con la fascia bianca).
- Rimini: fuori carriera, tre persone nel pubblico. La difesa migliora ogni 5 punti; a 10 entra il terzo difensore, a 20 si tira dagli angoli come a Ginevra, a 30 si scambiano di posto come ai Mondiali. Da 30 in poi corrono anche il 10% più veloci ogni 5 punti, senza limite, e sempre a 30 entra il quarto, con la maglia bianca "Heart Attack" (senza il marchio della ditta). Uno ha la maglia bianca semplice (i fulmini a Rimini sono stati tolti) ed è rasato biondo, con i fiori viola sulla testa e l'orecchino a sinistra. Dopo 5 difese di fila (le azzera solo un punto) la partita finisce; in classifica vanno i punti.
- PROVA = true apre tutti i livelli: solo per le prove,
  online resta false.
- Le schermate prima e dopo il livello hanno lo stesso ordine
  e lo stesso stile.
- Luoghi: nel titolo la gara, sotto il posto e poi la città.
- Tre classifiche separate: Per sport, Sul serio, Rimini. Si vedono i primi 50 (`QUANTI` in classifica.gs) e l'elenco si apre sulla riga di chi gioca.
- La classifica online è attiva (URL_CLASSIFICA). Prima di cambiare la difficoltà di un livello, avvisare:
  i punteggi vecchi non sarebbero più confrontabili. L'anteprima di prova invece tiene i punteggi solo sul dispositivo.
- Se cambia classifica.gs va ricopiato in Apps Script e ripubblicato: Gestisci deployment, matita, Nuova versione
  (così l'indirizzo resta lo stesso).
- Nel foglio: nome, punti, livello, data e codice; più due schede di soli totali, senza nomi né codici: "Partite" (`conta` nel gioco, `segna` nello script: aperture, carriere iniziate e partite a Rimini, al giorno) e "Livelli" (`segnaLivello`: tentativi, superato, perso e interrotto finché quel telefono non supera il livello la prima volta, "tchouk-superati"; dopo conta solo "Rifatto"). `SCRIPT` in classifica.gs va alzato a ogni modifica: la risposta dell'indirizzo dice quale script è attivo. Si conta al primo tiro. Se cambiano nomi o ordine dei livelli, cambiarli anche in classifica.gs. Il tempo di gioco non si raccoglie.

## Testi
- Corti e ironici, da sport minore.
- Per chi gioca, parole che vadano bene per tutti
  (non "bravo" o "campionessa").
- Nelle battute gli altri sport sono calcio, basket e ping pong:
  nessun altro, tranne il korfball in una battuta di Chiara.
- "Bordo del pannello", mai "telaio".
- "Cinesini" sono i dischetti da allenamento.

## Storia
- "Per sport", 6 livelli: Primo allenamento, Serie B, Serie A,
  EWC, Ginevra, Mondiali.
- "Sul serio", 10 livelli più difficili: Dimostrazione in
  spiaggia, Oratorio, Torneo precampionato, Serie A giornata 1,
  Winy Christmas, Serie A giornata 2, EWC, Serie A play-off,
  Torneo sotto le Stelle, Mondiali.
  I tre tornei (precampionato, Winy, Stelle) sono più facili
  delle partite vicine: è voluto.
- Da Ginevra in poi si gioca con la nazionale, in azzurro.
- Palle: rossa e blu a Ginevra, nera e verde in Serie A e B,
  Mondo gialla e blu ai Mondiali di Ferrara,
  blu a fiori gialli in tutti gli altri livelli.
- Chi gioca ha il numero 12.
- In spiaggia (Pesaro e Rimini) tutti hanno le maniche corte.
- Con la nazionale (livelli con naz) la squadra ha la divisa della foto: blu, riga verticale con tricolore
  e trattini bianchi, pantaloncini blu scuro, calzettoni blu.
  A Kaohsiung (naz:2) la maglia è un'altra: strisce bianche su spalle e fianchi, scudetto tricolore, "ITALIA" dorato, numero piccolo in alto, pantaloncini blu.
- Zia Erika: svizzera, sta a Forlì, bionda con i capelli
  mossi, crede che sia pallamano. Solo in "Per sport".
- Ad Asti c'è lo striscione rovinato "Palahit", tra l'albero e le bottiglie.
- Livello segreto "Europei Over 40" (numero interno 40): si apre solo vincendo i Mondiali di "Sul serio".
  Centro sportivo di Macolin/Magglingen, Svizzera, vent'anni dopo: capelli grigi, fuori classifica.
  Gli avversari sono inglesi (non svizzeri): hanno la maglia rossa con le spalle bianche (dalla foto) e nessun numero.
  Ogni tanto a chi difende si blocca la schiena: per 3 secondi non corre e non prende.
- Giacomo: il capitano, testa rasata, numero 15, con la fascia gialla, in forma come sempre (niente capelli grigi). Solo negli Over 40.
- Fabrizio: capelli e barba neri (barba normale, non lunga), occhiali, vestito da Babbo Natale,
  molto spiritoso. Solo ad Asti (Winy Christmas), dove le battute
  dalla tribuna sono tutte sue.
- Serie A di "Per sport": chi difende con il 99 ha i capelli biondi, corti e dritti in su con il gel ("tipo Frey"), senza fascetta. In tribuna due persone senza nome suonano il tamburo, a tratti, dopo ogni punto
  e negli ultimi dieci secondi.
  Al terzo punto chi ha la sciarpa dice «Questo è proprio forte, facciamolo allenare da noi prima
  che finisca la stagione».
- Play-off a Gerenzano (`pranzo:1`): 4 volte su 10 il pubblico dice frasi sullo scudetto e sul pranzo che si fredda (`siG`, `presaG`...). Chiara lì è in tribuna ma non dice le sue. A livello superato è lei a consegnare lo scudetto (`premia`, disegno `scudetto`).
- Chris: occhiali, capelli neri. In tribuna ha da ridire su tutto: arbitro,
  pannello, righe e biglietto. Nel disegno e in tribuna ai Mondiali, solo in "Sul serio"; metà delle battute sono sue.
- Delain: capelli neri, senza occhiali. Ai Mondiali di "Per sport", nel disegno
  e in tribuna. Parla solo in maiuscolo e dice solo sei frasi: TIMEOUT / IN DIFESA BISOGNA USARE I PIEDI /
  STAI GIÀ SUPERTAGLIANDO TROPPO! / VEDI? HANNO USATO I PIEDI (presa) / IL PANNELLO NON HA SUPERTAGLIATO! (mancato) / HO FINITO I TIMEOUT! (ultimi secondi)
- Chiara: bionda con i capelli lisci, ha portato il tchoukball
  in Italia. Solo in "Sul serio", con battute leggere e poche (`DI_CHIARA`): escono solo al precampionato e ai Mondiali, e le dice sempre lei.

## Da fare
- La condivisione è spenta: si riaccende con CONDIVIDI = true.

## Icona e anteprima
icona-*.png e manifest.webmanifest servono a "Aggiungi a schermata Home"; icona-android-*.png hanno più margine perché Android le ritaglia in tondo;
se si cambia l'icona, alzare il ?5 nei link (index.html e manifest);
sull'icona c'è scritto TCHOUK?! e la palla è un misto dei quattro palloni, senza marche; il disegno lucido viene dall'autore, con l'onda azzurra ridisegnata e lo sfondo pieno fino ai bordi; anteprima.jpg è l'immagine che appare
mandando il link. Il gioco resta tutto in index.html e funziona anche senza questi file.
- A Rimini (solo lì, per ora) la palla si trascina di lato per scegliere da dove tirare: due freccette ai lati, sempre visibili.
  Avanti si arriva solo a z .65: più vicino, dal centro, si segnava troppo facilmente.
- Su certi telefoni Android i disegni tenuti da parte (sfondo, sagome) possono svuotarsi: sfondoVivo() controlla ogni 1,5 s
  e rifaiDisegni() li rifà. Ogni nuova figura tenuta da parte va azzerata lì. In memoria restano al massimo due sfondi.
- Nella barra di Rimini: al centro, in rosso, "Da battere": il primo della classifica online; sotto i punti, in blu, "Tuo record": quello del telefono.
- Le prove automatiche non devono mai scrivere nel foglio vero: vanno fatte su una copia con URL_CLASSIFICA vuoto.
- Mondiali (Ferrara e Kaohsiung): durante lo scambio di posto chi corre sulla palla tiene la velocità dello scambio. Prima rallentava e i tiri velocissimi entravano sempre.
- EWC di "Per sport" (Düsseldorf): difendono il 35, biondo e molto alto di statura, e il 6, moro di capelli e di pelle chiara.
- Serie A a Brembate Sopra: difende il 7, capelli neri mossi e fascetta nera.
- Serie A a Caronno Pertusella: difendono l'11, capelli neri corti senza fascia, e il 38, capelli neri e pelle chiara.
- Play-off a Gerenzano: difendono il 5 (capelli neri lisci fino al collo, fascetta bianca), la 13 (pelle chiara, capelli ricci castano chiaro raccolti in una coda) e il 15 (capelli mossi biondo castano, senza fascia).
- EWC a Traiskirchen: difendono il 13 (quello con la termica) e il 7, con lo stesso taglio preso da una foto (corti e sfumati sulla nuca, più pieni sopra): il 13 castano, il 7 biondo; poi la 12, bionda con la coda alta di lato.
- Mondiali: a Ferrara difendono 1, 4 e 7, con lo stesso taglio corto nero, il 4 con le mèche bionde (`oliva:1`). A Kaohsiung 6, 18 e 23, capelli neri uguali per tutti, senza fascia né coda (`oliva:2`), maglia dalla foto (`kaoh`: bianca, maniche rosse, spalle blu, senza il marchio della ditta). Tutti di pelle olivastra.
- Dimostrazione in spiaggia: difende un personaggio biondo (capelli corti leggermente mossi), di pelle chiara, con due strisce nere tatuate su un braccio e su una gamba (a destra).
- Torneo a Saronno: difende il 15, capelli castani mossi, senza fascia.
- Rimini: quando arriva il terzo in difesa (10 punti) piove finché non si segnano altri 5 punti (`PUNTI_PIOGGIA`), poi torna il sole. Quello con i fiori in testa dice «Con la pioggia io non gioco!» ed esce (`assente`): intanto difendono in due, poi dice «Ha smesso? Allora rientro!», rientra e sono in tre. Poi ripiove ogni 15 punti (`OGNI_PIOGGIA`: 25, 40, 55...), sempre per 5: esce di nuovo e restano gli altri. Il quarto entra a 30, appena chi ha i fiori è rientrato.
- Crediti: scritta "Credits o come si scrive" in fondo alla prima pagina, apre un foglio con i nomi (`CREDITI`). Solo nomi e frasi dati dall'autore, mai segnaposto.
- Se si esce dal gioco durante i tiri (chiamata, altra app, schermo spento) va in pausa da solo.
- Limbiate (892): tutti e tre di pelle chiara, capelli corti e mossi, senza fascia né baffi: castano, nero (con meno capelli), castano chiaro.
- Rimini, pubblico: la prima persona a sinistra ha la canotta turchese "l'ultima cena / Forlì NoStop / Tosca Bagno 64" con la tavolata e il gallo (dalla foto; il nome del bagno è voluto), i capelli castano scuro corti, folti e spettinati, ogni 12 secondi e a ogni punto fa le corna con gli indici ai lati della testa,, i pantaloni lunghi neri (scalza), poca barba, baffi sottili e gli occhiali rossi da festa, a righe.
- Zia Erika arriva al livello 2 di "Per sport": prima non compare e non se ne parla. Nella pagina "Per sport" ci sono l'amica, chi gioca e l'allenatore.
- Vinti i Mondiali (di tutte e due le carriere) prima si salva o no il punteggio, poi si sceglie, come a Rimini: così non si perde.
- Brembate (Bergamo), pubblico: accanto al custode una persona con gli occhiali e la maglietta nera, rossa e giallo acido con la scritta "RICAMBI" (senza il nome della ditta).
- Caronno, pubblico: accanto al custode una persona con i capelli neri e la maglietta nera con il panda arrabbiato, senza scritte.
- Rimini, avvisi: una coda (`coda`), mai due insieme e nessuno si perde. Chi esce per la pioggia parla per primo e si avvia solo dopo che la sua frase è comparsa; rientra quando dice la sua.
- Lendinara: chi difende con il 57 ha i capelli rasati cortissimi (si vede la pelle), castano scuro, senza fascetta. I tre degli Over 40 restano come sono.
- Rimini: chi ha la canotta The Zeroes ha gli stessi capelli rasati del 57 di Lendinara, senza coda. I due di Asti restano come sono.
- Rimini: chi ha la maglietta Heart Attack ha i capelli grigi corti, senza fascetta.
- Rimini: chi ha la canotta I play like a chit ha la pelle chiara e i capelli neri corti, senza fascetta.
- Rovello Porro, pubblico: tra la sciarpa e l'arbitro una persona in camicia, con gli occhiali, che legge un lettore di libri elettronici (senza marchio). Non alza mai gli occhi, nemmeno quando gli altri esultano, e non dice frasi.
- Arbitro: con la presa della difesa non fa nessun gesto; palla in area (punto regalato): un braccio teso di lato; cattivo rimbalzo: gesto ufficiale n. 19 (regola 11.2), avambracci in alto sopra la testa, palmi aperti, dita piegate ad angolo retto con le punte che si toccano, come il bordo alto del pannello. Gli altri gesti si cambiano solo su indicazione, non si inventano.
- "Swipe verso il pannello" resta per i primi 2 tiri nel primo livello delle due carriere e a Rimini. Finché c'è, la spiegazione di un errore non si consuma: compare all'errore successivo.
- Crediti, prima riga: "Pensato troppo e real-IA-zzato da Ario", tutto dello stesso colore. È voluto, non è un errore.
- anteprima.jpg (1200x630) ha lo stesso stile dell'icona: logo, raggi rossi, onda azzurra e le due frasi. Se cambia, alzare il ?3 nel link in index.html.
- Record per livello: nella pagina "Livelli" in blu "Il tuo record", solo sul telefono ("tchouk-livelli"), solo a livello superato, in carriera o no. Non nella Dimostrazione (punti sempre uguali). Niente classifica online per livello.
- Over 40: 6 tiri e difesa lenta (vel 1.25). È fuori classifica ed è voluto che sia più facile dei Mondiali.
- Crediti: dal menu e, vinta la carriera di "Sul serio", come titoli di coda (`titoliDiCoda`) tra il salvataggio e la scelta: scorrono 17 secondi, "Avanti" li salta. Un nome in `CREDITI` compare in tutti e due i posti. In fondo il collegamento a tchoukball.it e la frase `FINE_CREDITI`.
- Lendinara, pubblico: con Zia Erika ci sono una persona con i capelli rossi lisci, il thermos e la coperta a quadri (seduta, «Fa più caldo fuori.») e una con i capelli grigi corti, gli occhiali, l'impermeabile verde e l'ombrello chiuso («Io aspetto che smetta.», solo negli ultimi secondi: la mattina c'era il sole).
- Oratorio, pubblico: sulla panchina a sinistra (Mario è a destra) un ragazzo che aspetta di giocare a porticine: capelli biondi spettinati, maglietta rossa con la riga bianca, pallone da calcio sulle ginocchia («Ma le porticine quando tornano?»).
- Queste tre frasi (`DI_PASSAGGIO`) escono al massimo una volta a partita; il resto lo dicono Zia Erika e Mario.
- Primo allenamento, pubblico: accanto al custode uno con i capelli neri corti, la maglietta blu, i pantaloncini neri e le scarpe blu. Dice «Nel riscaldamento facciamo calcetto eh» una volta a partita, appena sparisce "Swipe verso il pannello". Nessun altro in più.
- Serie A a Rovello e play-off a Gerenzano (`squadre:1`): il pubblico ha le maglie di altre squadre: a Gerenzano nelle file dietro, a Rovello in prima fila, con Zia Erika, sciarpa, chi legge, custode e tamburi nella seconda (`maglieDavanti`). Mai la maglia di chi è in campo.
  Le maglie definitive le dà l'autore, una alla volta, prima Rovello (`SQUADRE_ROVELLO`: sei posti da sinistra a destra). Fatte: quarto posto, viola con i fulmini, le fiamme rosa e l'11 (`fiamme`, dalla foto, senza la farmacia); quinto posto, blu con le pennellate oro e azzurre, collo bianco e stemma tondo (`oro`, dalla foto, senza la ditta); terzo posto, Caronno, blu notte con le strisce bianche e oro sui fianchi (`notte`, dalla foto, senza scritte); secondo posto, rossa con il cerchio e la W a saetta bianchi (`saetta`, dalla foto); primo posto, Cassano, bianca e blu con lo stemma dei tre uccelli (`cassano`, dalla foto, senza scritte); sesto posto, blu con due fasce bianche in diagonale e lo scudetto tricolore (`fasce`, dalla foto, senza marchio e senza numero). Rovello è completo; quelle di Gerenzano sono provvisorie. Uomini e donne mischiati: capelli corti e lunghi alternati.
- Limbiate, pubblico: in prima fila, l'ultimo a destra ha i capelli castani corti, la maglietta arancione, una gamba ingessata e due stampelle. Quando si esulta alza le stampelle, ma non salta.
- Torneo precampionato a Saronno, pubblico (`INTERVISTA`): a destra del custode uno con la maglia di casa vista davanti (`casa`, dalla foto, senza marca e senza numero), i capelli castano scuro mossi, folti e spettinati (dalla foto) e il microfonino al collo, che parla a tratti; accanto chi lo riprende, con la telecamera in spalla e la lucina rossa, che non si distrae mai. Una volta a partita, dal terzo tiro in poi, chi è intervistato dice in due pezzi «Nel tchoukball si fanno amicizie / di diverso tipo», e mentre parla non esulta. Chi riprende non dice niente.
- Play-off a Gerenzano, pubblico (`PLAYOUT`): in prima fila, l'ultimo a destra ha la maglia bianca con le spalle rosse, la riga rossa su un fianco e lo stemma tondo (dalla foto, senza marca e senza numero) e i capelli cortissimi e mossi. Una volta a partita, dal terzo tiro in poi, dice «Io ho vinto un playout giocando in 5». Accanto, al posto di chi legge il giornale (`RIGHE`): maglia a righe verticali bianche e rosse con il colletto bianco, pantaloncini rossi (dalla foto) e capelli castani corti; dice le frasi del pubblico.

## Decisioni già prese (non riproporre)
- No a: avviso "Gira il telefono", gioco senza rete, "Ti hanno superato", nota sulla privacy, pulsante per i contatti, classifica online per livello,
  maglietta "Are you good at tchoukball", frase a 20 punti e pedalò a Rimini, IA in rosso nei crediti, raccolta del tempo di gioco.
- Si dice "con", mai "contro"; "L'allenatore", mai "il mister"; "in campo", mai "di là".
- Le frasi date dall'autore si usano parola per parola. I testi nuovi si fanno vedere prima.
- Il leone in Austria resta. L'ordine dei livelli di "Sul serio" resta. Un livello perso si può riprovare senza limiti, tenendo i punti.
- Se una descrizione dei capelli non nomina la fascia, la fascia non c'è.
- "Tosca Bagno 64" è l'unico nome di ditta voluto sulle maglie.
- La firma in prima pagina, "Gioco pensato e realizzato da AI(Ario)", resta diversa dai crediti.

## Idee ancora aperte
- Dopo il salvataggio: "Sei al 5° posto, a 12 punti da...".
- Foglio con il QR per la palestra; pubblico con i colori della squadra.
- Punteggio massimo più basso in classifica.gs (serve ripubblicare lo script).
- Prove su telefoni veri, soprattutto iPhone e suoni.
- Se diventasse un gioco ufficiale: rivedere le frasi sugli arbitri, sull'alcol e sulla nazionale, e chiedere il permesso alle persone e per maglie e loghi.

## Prove e immagini
La cartella `prove/` ha i controlli automatici e gli script delle immagini: leggere `prove/LEGGIMI.md`.
Non serve al gioco. È pubblica come il resto: niente nomi, foto, email o password.
