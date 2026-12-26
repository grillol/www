# luigigrillo.com

Sito personale statico, costruito con Astro 7. Italiano come lingua principale, inglese sotto `/en/`.

## Requisiti

- Node.js **22.23.4 o superiore** (consigliato Node.js 24 LTS). Astro 7 non funziona con Node.js 20.
- Per pubblicare: Git sul PC; Git e Docker sulla VPS.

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

## Pubblicazione sulla VPS (Git + Docker)

Il repository contiene `Dockerfile` e `docker-compose.yml`: la VPS scarica il codice da GitHub, fa la build dentro Docker (non serve Node sul server) e avvia un container nginx con solo i file statici. Le cartelle pubbliche `/qr/` e `/r/` del vecchio sito non sono nel repository: stanno in `extra/` sulla VPS e vengono montate nel container.

Una volta sola, sulla VPS:

```bash
git clone https://github.com/grillol/www.git ~/luigigrillo-astro
mkdir -p ~/luigigrillo-astro/extra
cp -a ~/luigigrillo.com/web/qr ~/luigigrillo.com/web/r ~/luigigrillo-astro/extra/   # cartelle pubbliche del vecchio sito
cd ~/luigigrillo-astro && docker compose build
cd ~/luigigrillo.com && docker compose down      # ferma il vecchio sito
cd ~/luigigrillo-astro && docker compose up -d
```

A ogni aggiornamento: sul PC `git push`, poi sulla VPS

```bash
cd ~/luigigrillo-astro && git pull && docker compose up -d --build
```

Il container nginx serve solo file statici: imposta le intestazioni di sicurezza, la compressione, la pagina 404 e i reindirizzamenti dal vecchio sito (`index_en.html`, `index_fr.html`, `/dad`). HTTPS lo gestisce il reverse proxy.

## Regole sui contenuti (dicembre 2026)

- Nessun cliente nominato.
- DigiAE e il biodistretto Terre degli Iblei non si citano, per ora.
- Nessun riferimento all'aspettativa.
- I testi derivano dall'About LinkedIn di riferimento (9 dicembre 2026).
