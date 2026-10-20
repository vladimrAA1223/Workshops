# Atelier — demo live pentru workshopul de AI

Aplicație single-page (React, Tailwind, Framer Motion) folosită ca mediu de demo în workshop. Douăsprezece sarcini reale de agenție, fiecare în același tipar de transformare: intrarea brută în stânga, Claude în centru, rezultatul curat în dreapta.

Demo-urile sunt grupate în trei pachete, pe roluri. Fiecare pachet începe cu o secțiune care spune pentru cine e, ce problemă rezolvă și ce câștigă echipa.

| Pachet | Demo-uri |
| --- | --- |
| 1. Social media | 01 Filtrarea monitorizării, 02 Raportul care se contrazice, 03 Auditul competitorului, 04 Brief-ul devine calendar, 05 Comentariile din weekend |
| 2. Account management | 06 Propunerea vs brief-ul, 07 Brief, brandbook și ore, 08 Filtrul de întrebări, 09 Mailul către client, 10 Pregătirea ședinței |
| 3. Design | 11 Infografic editabil, 12 Sparring partner pentru designer |

- Fiecare demo are banda „În culise”: ce aplicație deschide Claude și ce decide, pe o linie, cu jurnalul complet la cerere.
- Fiecare demo are un cronometru cu orele de muncă manuală economisite.
- Progresul sesiunii (demo-uri rulate, timp manual înlocuit) se ține în browser; se resetează din colțul de progres.

## Pornire

```bash
npm install
npm run dev
```

Se deschide la http://localhost:5173. Totul rulează local.

## Structură

- `src/data.js` — pachetele (`PACK_DEFS`: ordinea, textele, demo-urile din fiecare), ce câștigă echipa din fiecare demo (`GAINS`) și datele demo-urilor
- `src/data-noi.js` — datele demo-urilor 07, 08 și 12, pe Caraiman; ghidurile live sunt în `docs/demo-uri-noi/`
- `src/components/Transformation.jsx` — tiparul comun al tuturor demo-urilor, cu cronometrul
- `src/components/Backstage.jsx` — banda „În culise”; pașii fiecărui demo sunt în `TRACE`, în fișierul demo-ului
- `src/components/Progress.jsx`, `src/progress.js` — progresul sesiunii
- `src/demos/` — cele douăsprezece demo-uri

Date ilustrative, de înlocuit cu date reale: postările din auditul competitorului, tabelul de concursuri (04), comentariile (05), mailurile și minuta (10), fragmentul de strategie și orele (07).
