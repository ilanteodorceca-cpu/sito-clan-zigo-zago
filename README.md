# Sito Web · Clan Zigo Zago (AGESCI Ferrara 6)

Nuovo sito statico del **Clan Zigo Zago · AGESCI Ferrara 6**, progettato per riprendere fedelmente i colori e gli elementi storici del sito originale su Google Sites (verde scout a spina di pesce, oro e viola del giglio AGESCI, badge *Radio Campo*, barra *Adunata* e sezione *Partiamo dalle origini!*), con una grafica moderna, responsive e pronta per essere pubblicata gratuitamente su **Netlify** tramite **GitHub**.

---

## Struttura del progetto

- `index.html` — Home page (Hero con Giglio AGESCI, Radio Campo, Origini & Foto del primo clan, anteprima attività)
- `attivita.html` — Pagina dedicata a tutte le attività, con filtri per categoria e modulo contatti compatibile con **Netlify Forms**
- `404.html` — Pagina di errore personalizzata in stile scout
- `css/styles.css` — Stili, palette colori e layout responsive
- `js/data.js` — **File principale da modificare** per aggiornare news, date, luoghi e descrizioni delle attività
- `js/app.js` — Gestione menu mobile, ticker Radio Campo, filtri attività e modale di ricerca (`Ctrl+K`)
- `assets/logo-clan.svg` — Emblema vettoriale AGESCI
- `assets/foto-primo-clan.svg` — Segnaposto per la foto del primo clan
- `netlify.toml` — Configurazione per il deploy automatico su Netlify

---

## Come personalizzare contenuti e foto

1. **Inserire la vera "Foto del primo clan"**:
   - Copia la tua immagine nella cartella `assets/` (es. `assets/foto-primo-clan.jpg`).
   - Apri `index.html` e sostituisci `assets/foto-primo-clan.svg` con `assets/foto-primo-clan.jpg`.
2. **Aggiornare news di Radio Campo e date delle Attività**:
   - Apri `js/data.js` e modifica gli elenchi `radioCampoNews` e `attivita`.

---

## Come pubblicare gratuitamente su Netlify da GitHub

1. Crea un nuovo repository su **GitHub** (anche privato o pubblico) e carica tutti i file di questa cartella (`git init`, `git add .`, `git commit -m "Primo caricamento sito Clan Zigo Zago"`, `git push`).
2. Accedi su [app.netlify.com](https://app.netlify.com/) (puoi accedere direttamente con il tuo account GitHub).
3. Clicca su **Add new site → Import an existing project → GitHub** e seleziona il repository appena creato.
4. Verifica le impostazioni (già lette in automatico da `netlify.toml`):
   - **Build command**: *(lascia vuoto)*
   - **Publish directory**: `.`
5. Clicca su **Deploy site**: in pochi secondi il sito sarà online gratis su un indirizzo `https://nome-scelto.netlify.app`, e si aggiornerà automaticamente ogni volta che carichi una modifica su GitHub!
