# Atelier — demo live pentru workshopul de AI

Aplicație single-page (React, Tailwind, Framer Motion) folosită ca mediu de demo în workshop. Douăsprezece sarcini reale de agenție, fiecare în același tipar de transformare: intrarea brută în stânga, Claude în centru, rezultatul curat în dreapta.

Demo-urile sunt grupate în trei pachete, pe roluri. Fiecare pachet începe cu o secțiune care spune pentru cine e, ce problemă rezolvă și ce câștigă echipa.

| Pachet | Demo-uri |
| --- | --- |
| 1. Social media | 01 Monitorizare și listening, 02 Raportul care se contrazice, 03 Auditul competitorului, 04 Brief-ul devine calendar, 05 Community management, cu Claude |
| 2. Account management | 06 Propunerea vs brief-ul, 07 Sănătatea contractului, 08 Filtrul de întrebări, 09 Mailul către client, 10 Pregătirea ședinței |
| 3. Design | 11 Infografic editabil, 12 Vizualul, verificat live (apel real la Claude) |

După pachete: secțiunea de conectori (ce face Claude în fiecare aplicație și pentru ce departament), exercițiile 2–3, pasul următor (un proiect Claude per client) și, la final, ghidul proiectelor Claude: proiectul master al agenției și proiectele client.

Pagina separată `/conectori` arată, demo cu demo, ce conectori, exporturi sau integrări trebuie ca fiecare demo să ruleze pe date reale, plus ordinea de configurare. Datele ei sunt în `CATALOG`, `DEMO_NEEDS` și `SETUP_ORDER`, în `data.js`.

- Fiecare demo are banda „În culise”: ce aplicație deschide Claude și ce decide, pe o linie, cu jurnalul complet la cerere.
- Fiecare demo are un cronometru cu orele de muncă manuală economisite.
- Progresul sesiunii (demo-uri rulate, timp manual înlocuit) se ține în browser; se resetează din colțul de progres.

## Pornire

```bash
npm install
npm run dev
```

Se deschide la http://localhost:5173. Totul rulează local, în afară de demo-ul 12.

### Demo-ul 12: verificarea live

Demo-ul 12 trimite poza la Claude (Claude Opus 5.5) prin funcția `api/check-image.js`. Cheia nu ajunge în browser.

- Local: copiați `.env.example` ca `.env.local` și completați `ANTHROPIC_API_KEY`. Serverul local citește cheia la fiecare verificare, fără repornire.
- Pe Vercel: Project Settings → Environment Variables → `ANTHROPIC_API_KEY`, apoi redeploy.

Fără cheie, demo-ul arată mesajul „Lipsește cheia API”. Butonul „Folosește un vizual de test” desenează un vizual cu greșeli intenționate, bun pentru o probă înainte de workshop.

## Structură

- `src/data.js` — pachetele (`PACK_DEFS`: ordinea, textele, demo-urile din fiecare), ce câștigă echipa din fiecare demo (`GAINS`) și datele demo-urilor
- `src/data-noi.js` — datele demo-ului 08, pe Caraiman; ghidurile live pentru demo-urile Caraiman sunt în `docs/demo-uri-noi/`
- `src/components/Sections.jsx` — conectorii și pasul următor; textele lor sunt în `CONNECTORS` și `NEXT_STEP`, în `data.js`
- `api/check-image.js` — verificarea live din demo-ul 12, cu regulile din brandbook-ul Caraiman
- `src/components/Transformation.jsx` — tiparul comun al tuturor demo-urilor, cu cronometrul
- `src/components/Backstage.jsx` — banda „În culise”; pașii fiecărui demo sunt în `TRACE`, în fișierul demo-ului
- `src/components/Progress.jsx`, `src/progress.js` — progresul sesiunii
- `src/demos/` — cele douăsprezece demo-uri

Date ilustrative, de înlocuit cu date reale: comentariile ADAMA (01), postările competitorului (03), tabelul de concursuri (04), comentariile Medical Park (05), orele, tariful și timesheet-ul din contract (07), mailurile și minuta (10), KPI-urile din contract (exercițiul 1). Linkurile reale ale paginilor Ciucaș se completează în `COMPETITOR_LINKS`, în `data.js`.
