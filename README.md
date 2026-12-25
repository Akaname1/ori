# Ori

Ori è il prototipo di un assistente virtuale per chi studia all'Università di Napoli L'Orientale. Risponde a domande su esami, tasse, piano di studi, borse, laurea e uffici, e rimanda alla pagina giusta di [unior.it](https://www.unior.it/it). Si usa in italiano e in inglese.

> **Prototipo non ufficiale.** È nato da un'iniziativa personale e non è un servizio dell'ateneo. Le informazioni vanno sempre verificate sul sito dell'università.

## Provarlo

Ori è online su https://akaname1.github.io/ori/.

Sul computer apri `index.html` con un doppio clic: si apre nel browser e non serve installare nulla.

In VS Code, con l'estensione **Live Server**, fai clic destro su `index.html` e scegli *Open with Live Server*. La pagina si aggiorna da sola a ogni modifica salvata. Sul computer Ori risponde senza IA, perché il programma di Cloudflare accetta solo le domande del sito pubblico.

## Metterlo online

Il sito usa GitHub Pages, che è gratis. Per rifarlo da zero:

1. Su GitHub crea un repository pubblico, per esempio `ori`.
2. Con *Add file → Upload files* carica `index.html`, `anteprima.png` e `README.md`, poi conferma con *Commit changes*.
3. In *Settings → Pages* scegli *Deploy from a branch*, `main` e `/ (root)`, e salva.

Dopo qualche minuto il sito è su `https://NOMEUTENTE.github.io/ori/`. Per aggiornarlo, carica di nuovo i file cambiati.

`anteprima.png` è l'immagine che si vede quando si condivide il link. Se il sito cambia indirizzo, aggiorna `og:url` e `og:image` all'inizio di `index.html`.

La pagina non scarica nulla da altri siti: carattere e icona sono dentro il file. Senza IA le domande restano nel browser di chi le scrive. Con l'IA di Cloudflare vengono inviate a Cloudflare, e la pagina lo dice da sola nella home e sotto la chat.

Date e importi valgono per il 2026/27: vanno ricontrollati ogni anno accademico.

## Come risponde

- **Con l'IA su claude.ai:** il modello è Claude, usato con l'account di chi apre la pagina.
- **Con l'IA sul sito pubblico:** il modello è quello gratuito di Cloudflare. Come funziona e come si rifà è spiegato sotto.
- **Senza IA:** quando apri il file sul computer, quando la quota del giorno è finita o quando l'IA non risponde, Ori cerca tra le informazioni salvate e mostra le frasi più vicine alla domanda, con i link. Il pulsante *Mostra tutto* apre la scheda completa. Se la domanda contiene un ISEE o la data in cui si paga la prima rata, mostra subito l'importo già calcolato. Se l'IA è solo occupata, prima di passare alle schede Ori riprova una volta, dopo poco più di un secondo.

In tutti i casi Ori usa solo le informazioni salvate nella pagina e segue la lingua della domanda, anche se la pagina è nell'altra lingua.

## L'IA gratuita di Cloudflare

È già attiva sul sito pubblico. Per rifarla da zero serve un account Cloudflare gratuito. Il programma da copiare è `cloudflare/worker.js`: non contiene chiavi, quindi può stare nel repository.

1. Nel pannello di Cloudflare, in *Workers & Pages*, crea un Worker e sostituisci il suo codice con quello di `cloudflare/worker.js`.
2. Nelle impostazioni del Worker aggiungi un collegamento (*binding*) di tipo *Workers AI* con nome `AI`.
3. Copia l'indirizzo del Worker in `index.html`, nella riga che comincia con `const WORKER=`, e carica di nuovo la pagina su GitHub.

Per spegnere l'IA scrivi `const WORKER='';` e carica di nuovo la pagina.

- **Quota:** 10.000 neuroni gratuiti al giorno. Nelle prove una domanda ne ha usati circa 26, quindi bastano per quasi 400 domande al giorno. Con il piano gratuito, quando finiscono l'IA si ferma senza addebiti e Ori torna alla ricerca nelle schede. Passando a un piano a pagamento questo limite non vale più.
- **Schede inviate:** con ogni domanda partono le 6 schede più vicine, più fino a 3 legate alla domanda precedente. Se non ne trova nessuna, Ori le invia tutte.
- **Abusi:** il programma risponde solo a `https://akaname1.github.io` e accetta circa 20 domande al minuto dalla stessa rete. Se il sito cambia indirizzo, aggiorna `SITE` in `worker.js`. Chi sa programmare può aggirare questi limiti: può consumare la quota del giorno ma, con il piano gratuito, non creare spese.
- **Modello:** Gemma 4 26B, scelto dopo un confronto con altri modelli gratuiti sulle domande più difficili. Si cambia nella riga `MODEL` di `worker.js`.
- **Controlli:** il modello scrive prima un confronto tra la domanda e la scheda, che la pagina nasconde, e poi la risposta. Due conti li fa la pagina, perché il modello può confondersi: gli importi delle tasse se la domanda contiene un ISEE (tabella `FASCE`) e la mora sulla prima rata se la domanda dice quando si paga (tabella `MORE`). Sotto ogni risposta *Leggi la scheda* mostra il testo originale.
- **Limiti:** è un modello piccolo e può sbagliare o tralasciare un dettaglio, anche su date e importi.

## Scadenze nel calendario

*Aggiungi al calendario* scarica un file `.ics` con la scadenza e un promemoria alle 9 di tre giorni prima. Su claude.ai il pulsante compare solo se la pagina pubblicata ha il permesso `downloads`.

## Dove si cambiano le informazioni

È tutto in `index.html`, nello script in fondo al file:

| Elenco | Cosa contiene |
|---|---|
| `PAGES` | Le pagine del sito: id, titolo, indirizzo, parole chiave, titolo in inglese |
| `KB` | Le informazioni: fonte, titolo, testo, pagine collegate, parole chiave, titolo e testo in inglese |
| `Q` | Le domande di esempio della home, in italiano e in inglese |
| `DUE` | Le scadenze mostrate in alto: data, testo, domanda collegata. Quelle entro 7 giorni sono evidenziate |
| `EN`, `T` | I testi dell'interfaccia in inglese e in italiano |
| `TR` | Le parole inglesi tradotte in italiano per la ricerca senza IA |
| `FASCE` | Gli importi delle tasse per fascia di ISEE, usati dal calcolo per l'IA. Devono coincidere con la scheda *Tasse: importi*; bollo e tassa regionale sono poche righe sotto, in `conto` |
| `MORE` | La mora sulla prima rata per data di pagamento. Deve coincidere con la scheda *Tasse: scadenze* |
| `face` | Il disegno della mascotte, con tre espressioni: `hi`, `think`, `ok` |

Ogni scheda ha il testo in italiano e, subito sotto, quello in inglese: se cambi una data o un importo, cambialo in tutti e due. Se l'inglese manca, Ori mostra la scheda in italiano e lo dice.

Le fonti si indicano con una lettera: `S` sito dell'ateneo, `V` vademecum, `D` documenti di ateneo, `A` sito ADISURC, `C` sito Unico Campania. Una scheda può averne più di una, per esempio `SV`.

## Fonti

- Sito [unior.it](https://www.unior.it/it), consultato a dicembre 2026.
- *Guida dello studente 2026/27*, *Regolamento in materia di contribuzione studentesca 2026/27* e *Calendario accademico 2026/27*, dal sito dell'ateneo. Date e importi di tasse, piano di studi, immatricolazioni, corsi singoli e laurea sono stati confrontati con questi documenti il 24 dicembre 2026.
- Siti [ADISURC](https://www.adisurcampania.it) e [Unico Campania](https://www.unicocampania.it), consultati il 24 dicembre 2026.
- *Vademecum della matricola 2026/27* di Link Orientale. È una guida scritta da studenti e non è un documento ufficiale.
- *Statuto dei diritti e dei doveri di studentesse e studenti* (2017).
- Modulo di richiesta della carriera alias.

Da verificare: regole dei singoli corsi di laurea, salto d'appello, soglie di 40 e 90 CFU per i passaggi, massimo di 24 CFU soprannumerari, locale e prezzi della mensa, costo dell'abbonamento ai trasporti.

## Aspetto

Colori e carattere seguono il sito dell'ateneo: granata `#a22e37`, bordeaux `#741026`, verde acqua `#2ea299`, carattere Titillium Web (licenza SIL OFL 1.1, incorporato in `index.html`). La mascotte è uno studente disegnato apposta per Ori. Non usa il logo dell'università.

Mascotte, rosa dei venti e rosso della testata sono disegnati su `canvas` dalla funzione `draw2`, perché il tema scuro di Samsung Internet ricolora gli SVG. I disegni si modificano ancora come SVG, in `face` e in `<template id="rosa">`.
