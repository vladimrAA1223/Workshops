# Atelier — demo live pentru workshopul de AI

Aplicație single-page (React, Tailwind, Framer Motion) folosită ca mediu de demo în workshop. Nouă sarcini reale de agenție, fiecare în același tipar de transformare: intrarea brută în stânga, Claude în centru, rezultatul curat în dreapta.

- Demo-urile 01–06 pornesc de la fișiere (export, raport, propunere).
- Demo-urile A, B, C arată Claude lucrând direct în aplicații: Drive, Sheets, Calendar, Gmail, Slack, Facebook.
- Fiecare demo are banda „În culise”: ce aplicație deschide Claude și ce decide, pe o linie, cu jurnalul complet la cerere.
- Progresul sesiunii (demo-uri rulate, timp manual înlocuit) se ține în browser; se resetează din colțul de progres.

## Pornire

```bash
npm install
npm run dev
```

Se deschide la http://localhost:5173. Totul rulează local; datele sunt în `src/data.js`.

## Structură

- `src/components/Transformation.jsx` — tiparul comun al tuturor demo-urilor
- `src/components/Backstage.jsx` — banda „În culise”; pașii fiecărui demo sunt în `TRACE`, în fișierul demo-ului
- `src/components/Progress.jsx`, `src/progress.js` — progresul sesiunii
- `src/demos/` — cele nouă demo-uri
- `src/data.js` — toate datele (Demo 3, B și C conțin date ilustrative, de înlocuit cu date reale)
