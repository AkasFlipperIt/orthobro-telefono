# OrthoBro Mobile

App per cellulare che lavora insieme a OrthoBro 5.4 sul computer del reparto.

- **Aggiorna con il computer** (pulsante «Aggiorna» ⇄ in alto, in ogni schermata): un solo passaggio. Prima il telefono mostra i codici con le sole novità (pazienti nuovi, consegne, farmaci, esami, referti, schemi creati qui); poi inquadra il computer e riceve il foglio aggiornato. Le modifiche si tolgono solo quando il computer conferma di averle salvate. Vale anche se sul computer è collegato un collega: il computer riconosce dal codice l'operatore del telefono, che deve essere abilitato. Sul computer si parte dall'icona del codice QR, in alto a destra in ogni schermata; se il telefono non ha nulla da passare si sceglie l'operatore dal menu.
- **Accedi al computer** (pulsante «Accedi» in alto, serve OrthoBro 5.5): mostra un codice QR per entrare nel programma del reparto senza scrivere la password. Prima chiede volto, impronta o password. Il codice è cifrato per i computer del reparto, non contiene la password, cambia ogni 30 secondi e vale una volta sola. La prima volta serve un aggiornamento normale con il computer.
- **Ordina il menu**: con «Ordina», o tenendo premuta una voce, si trascinano le voci nell'ordine preferito. L'ordine resta sul telefono.
- **Compilatore**: si parte dal tipo di intervento, con gli stessi pacchetti di documenti del computer, che li trova già spuntati; autocompila diagnosi, interventi, farmaci e consegne; legge tessera sanitaria, carta d'identità elettronica ed elenchi stampati di patologie e farmaci; comprende le schede del rischio trombosi e del dolore.
- **Gestione consegne**: si spuntano e si aggiungono consegne; per ogni paziente si vedono la terapia (con «Sospendi» e «Aggiungi un farmaco») e la sintesi clinica in un'unica schermata, con l'andamento degli esami in monitoraggio, gli avvisi sui valori che cambiano in fretta e il diario degli ultimi giorni in sola lettura.
- **Foglio operatore**: le richieste da inserire sul programma aziendale (laboratorio, radiologia, consulenze, altro). La richiesta spuntata esce anche dal foglio consegne e sul computer risulta «Richiesta evasa», non «Eseguita».
- **Promemoria**: ogni ora le consegne critiche ancora da completare, se l'operatore dà il permesso. L'avviso dice solo quante sono. Si silenzia fino al prossimo aggiornamento dal computer oppure fino a fine giornata. Non usa server: funziona finché il telefono tiene aperta l'app, altrimenti compare alla riapertura. Non sostituisce il controllo del foglio consegne.
- **Acquisizione esami e referti**: fotografa il foglio, il paziente si riconosce dal nome e dalla data di nascita. Degli esami si scelgono prima i valori da cercare; dei referti si propongono farmaci, controlli e idoneità. Entra solo quello che si conferma.
- **Schemi e memoria**: gli schemi usati più spesso, senza pazienti.

Qui c'è solo il programma: nessun dato di pazienti, nessuna password, nessuna chiave.

- I codici sono cifrati con una chiave ricavata da nome utente e password: li apre solo chi usa le stesse credenziali.
- «Ricordami su questo telefono» è una scelta dell'operatore, spenta all'inizio: resta una chiave che il telefono può usare ma non mostrare, sbloccata da volto, impronta o codice. La password non viene mai salvata. Si toglie con «Dimenticami» o da sola dopo 30 giorni senza usare l'app.
- La pagina non può inviare dati in rete. Le immagini della telecamera restano sul telefono e non vengono salvate.
- Ogni modifica si salva sul telefono in una copia cifrata, che si cancella con «Esci» oppure dopo 12 ore alla prima riapertura.
- Restano sul telefono diagnosi, farmaci, schemi e consegne ricorrenti, senza pazienti.
- Tessere e fogli si leggono dentro il telefono. Ogni lettura va controllata: i farmaci entrano uno per uno, solo se confermati; un numero letto senza certezza resta vuoto. Gli intervalli degli esami sono indicativi: vale il referto.
- Dopo la prima apertura funziona anche senza rete.
- L'uso con pazienti veri richiede l'autorizzazione dell'azienda sanitaria.

Gli intervalli di sospensione dei farmaci sono un promemoria tratto dalle fonti citate accanto a ciascuno: decide l'anestesista.

Componenti di terze parti: QR Code Generator for JavaScript, (c) 2009 Kazuhiko Arase, licenza MIT; elenco dei comuni e degli Stati da python-codicefiscale, (c) Fabio Caccamo, licenza MIT; jsQR, (c) Cosmo Wolfe, licenza Apache 2.0 (LICENZA_jsQR.txt); Tesseract.js e modelli di lettura (LICENZE_lettura.txt).
