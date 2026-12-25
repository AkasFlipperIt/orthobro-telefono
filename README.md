# OrthoBro Mobile

App per cellulare con due parti:

- **Compilatore**: trasforma la scheda di un paziente in codici QR cifrati, da mostrare al lettore collegato al computer con OrthoBro 4.5 o successivo.
- **Gestione consegne**: legge con la telecamera il foglio consegne mostrato dal computer (OrthoBro 4.6 o successivo), permette di spuntare e aggiungere consegne e riporta le modifiche con un codice QR.

Qui c'è solo il programma: nessun dato di pazienti, nessuna password, nessuna chiave.

- I codici sono cifrati con una chiave ricavata da nome utente e password: li apre solo chi usa le stesse credenziali.
- La pagina non può inviare dati in rete. Le immagini della telecamera restano sul telefono e non vengono salvate.
- Ogni modifica si salva sul telefono in una copia cifrata, che si cancella con «Esci», quando il computer ha ricevuto, oppure dopo 12 ore alla prima riapertura.
- Restano sul telefono solo i nomi dei farmaci usati, con orari e schemi.
- Dopo la prima apertura funziona anche senza rete.
- L'uso con pazienti veri richiede l'autorizzazione dell'azienda sanitaria.

Gli intervalli di sospensione dei farmaci sono un promemoria tratto dalle fonti citate accanto a ciascuno: decide l'anestesista.

Componenti di terze parti: QR Code Generator for JavaScript, (c) 2009 Kazuhiko Arase, licenza MIT; elenco dei comuni e degli Stati da python-codicefiscale, (c) Fabio Caccamo, licenza MIT; jsQR, (c) Cosmo Wolfe, licenza Apache 2.0 (LICENZA_jsQR.txt).
