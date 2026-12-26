# luigigrillo.com

Sito personale statico, costruito con Astro 7. Italiano come lingua principale; inglese, francese e spagnolo sotto `/en/`, `/fr/` e `/es/`. Le vecchie pagine Curriculum, Progetti e Contatti esistono solo in italiano e inglese e sono escluse dai motori di ricerca.

## Requisiti

- Node.js **22.23.4 o superiore** (consigliato Node.js 24 LTS). Astro 7 non funziona con Node.js 20.
- Per pubblicare: Git sul PC; Git, Docker e rsync sulla VPS.

## Comandi

Dalla cartella `sitoWeb`:

| Comando | Cosa fa |
| --- | --- |
| `npm install` | Installa le dipendenze (la prima volta) |
| `npm run dev` | Anteprima locale con aggiornamento automatico su http://localhost:4321 |
| `npm run build` | Crea il sito finale in `dist/` |
| `npm run preview` | Mostra in locale il sito di `dist/` |

## Dove modificare i contenuti

| Cosa | File |
| --- | --- |
| Titolo, home, frasi brevi, pulsanti, contatti | `src/i18n/ui.ts` |
| Email, LinkedIn, GitHub, link al CV | `src/i18n/routes.ts` (oggetto `site`) |
| Schede dei progetti | `src/content/projects/it/*.md` e `src/content/projects/en/*.md` (stesso nome di file nelle due lingue; `order` decide l'ordine) |
| Chi sono, Privacy | `src/content/pages/it/*.md` e `src/content/pages/en/*.md` |
| Archivio "Osservo" | `src/content/archivio/*.md` (vedi `README.md.txt` nella cartella) |
| Pagina Riflessione | `src/i18n/reflection.ts` |
| Stile (colori, caratteri) | `src/styles/global.css` |
| Icone | componente `src/components/Icon.astro`; nomi su https://lucide.dev/icons (licenza ISC) |

**Foto:** copia il ritratto in `src/assets/luigi.jpg` (o `.png`, `.webp`). Astro lo ridimensiona e lo ottimizza; finché manca, la pagina Chi sono mostra le iniziali.

**CV:** copia il PDF in `public/cv/` e scrivi il percorso in `site.cv` dentro `src/i18n/routes.ts`, per esempio `'/cv/Luigi-Grillo-CV.pdf'`.

**Anteprime di condivisione (LinkedIn):** `public/og-it.png` e `public/og-en.png`.

## Pubblicazione sulla VPS (Git)

Sulla VPS il sito è servito dal container Apache/PHP già esistente (`~/luigigrillo.com`, container `luigigrillo_r`), che serve la cartella `~/luigigrillo.com/web`. Lì restano anche `r/` (Dolibarr) e `qr/`, che non fanno parte di questo repository. Reverse proxy e container non cambiano. Il repository sta accanto a `web/`, in `~/luigigrillo.com/sorgenti` (fuori da `web/`, quindi non è pubblico).

Una volta sola, sulla VPS:

```bash
git clone git@github.com:grillol/www.git ~/luigigrillo.com/sorgenti
```

A ogni aggiornamento: sul PC `git push`, poi sulla VPS

```bash
cd ~/luigigrillo.com/sorgenti && sh deploy/aggiorna.sh --dry-run   # facoltativo: mostra cosa cambierebbe
cd ~/luigigrillo.com/sorgenti && sh deploy/aggiorna.sh
```

Lo script scarica le modifiche, fa la build in un container Node temporaneo (non serve Node sulla VPS) e copia il risultato in `web/` con `rsync --delete`, senza mai toccare `r/` e `qr/`. Per proteggere altre cartelle: `KEEP="r qr altra" sh deploy/aggiorna.sh`.

## Regole sui contenuti (dicembre 2026)

- Nessun cliente nominato.
- DigiAE e il biodistretto Terre degli Iblei non si citano, per ora.
- Nessun riferimento all'aspettativa.
- I testi derivano dall'About LinkedIn di riferimento (9 dicembre 2026).
