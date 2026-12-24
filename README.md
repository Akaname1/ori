# Ori

Ori è il prototipo di un assistente virtuale per chi studia all'Università di Napoli L'Orientale. Risponde a domande su esami, tasse, piano di studi, borse, laurea e uffici, e rimanda alla pagina giusta di [unior.it](https://www.unior.it/it). Si usa in italiano e in inglese.

> **Prototipo non ufficiale.** È nato da un'iniziativa personale e non è un servizio dell'ateneo. Le informazioni vanno sempre verificate sul sito dell'università.

## Provarlo

Ori è online su https://akaname1.github.io/ori/ (senza IA).

Sul computer apri `index.html` con un doppio clic: si apre nel browser e non serve installare nulla.

In VS Code, con l'estensione **Live Server**, fai clic destro su `index.html` e scegli *Open with Live Server*. La pagina si aggiorna da sola a ogni modifica salvata.

## Metterlo online

Il sito usa GitHub Pages, che è gratis. Per rifarlo da zero:

1. Su GitHub crea un repository pubblico, per esempio `ori`.
2. Con *Add file → Upload files* carica `index.html`, `anteprima.png` e `README.md`, poi conferma con *Commit changes*.
3. In *Settings → Pages* scegli *Deploy from a branch*, `main` e `/ (root)`, e salva.

Dopo qualche minuto il sito è su `https://NOMEUTENTE.github.io/ori/`. Per aggiornarlo, carica di nuovo i file cambiati.

`anteprima.png` è l'immagine che si vede quando si condivide il link. Se il sito cambia indirizzo, aggiorna `og:url` e `og:image` all'inizio di `index.html`.

La pagina non scarica nulla da altri siti: carattere e icona sono dentro il file. Senza IA le domande restano nel browser di chi le scrive.

Date e importi valgono per il 2026/27: vanno ricontrollati ogni anno accademico.

## Come risponde

- **Con l'IA:** funziona solo nella versione pubblicata su claude.ai, dove Claude fornisce il modello. Ori riceve le informazioni salvate nella pagina e risponde solo a partire da quelle.
- **Senza IA:** quando apri il file sul computer o lo pubblichi altrove, Ori cerca tra le informazioni salvate e mostra le frasi più vicine alla domanda, con i link. Il pulsante *Mostra tutto* apre la scheda completa.

Per avere l'IA su un sito qualsiasi serve un piccolo server che tenga la chiave dell'IA. La chiave non va mai messa in questa pagina.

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
