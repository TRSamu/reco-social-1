# Reco Social — Mobile Landing Page

Copia mobile-first della landing page per **Reco Social**, pronta per essere caricata su GitHub e pubblicata con **GitHub Pages** (o qualsiasi hosting statico).

## Struttura della cartella

- `index.html` — Struttura della landing page mobile, How it works (con metodi PayPal, Apple Pay, Cash App, Venmo) e CTA diretta
- `styles.css` — Stili mobile-first con palette Reco Social e animazioni
- `app.js` — Animazioni, ticker, contatore live, selettore cashout e lettura dinamica del link CTA
- `cta-link.txt` — File di testo per modificare il link della CTA senza toccare il codice
- `assets/reco-social-logo.jpg` — Logo Reco Social
- `.nojekyll` — Disattiva Jekyll su GitHub Pages per servire i file statici senza elaborazioni

## Come modificare il link della CTA

1. Apri il file `cta-link.txt` (anche direttamente dall'editor web di GitHub).
2. Sostituisci `https://go.freerewards.blog/click` con il nuovo link desiderato (mantenendo `http://` o `https://`).
3. Salva/committa la modifica: la pagina aggiornerà automaticamente il link del pulsante CTA leggendolo dal file (supporta anche `cta-link.md` se preferisci rinominarlo).

## Come pubblicare su GitHub Pages

1. Crea un nuovo repository su GitHub e carica tutti i file presenti in questa cartella.
2. Vai su **Settings → Pages**.
3. In **Build and deployment**, scegli **Deploy from a branch**, seleziona il branch `main` e la cartella `/ (root)`, poi clicca **Save**.
