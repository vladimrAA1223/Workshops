# Atelier — demo live pentru workshopul de AI

Aplicație single-page (React, Tailwind, Framer Motion) folosită ca mediu de demo în workshop. Șase sarcini reale de agenție, fiecare în același tipar de transformare: intrarea brută în stânga, Claude în centru, rezultatul curat în dreapta.

## Pornire

```bash
npm install
npm run dev
```

Se deschide la http://localhost:5173. Totul rulează local; datele sunt în `src/data.js`.

## Structură

- `src/components/Transformation.jsx` — tiparul comun al tuturor demo-urilor
- `src/demos/` — cele șase demo-uri
- `src/data.js` — toate datele (Demo 3 conține postări ilustrative, de înlocuit cu date reale)
