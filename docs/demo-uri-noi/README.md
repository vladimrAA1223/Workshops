# Fortuners workshop: new demos A, B, C

Standalone additions. The six existing demos are untouched.

Each demo exists in two forms:
- **Live in Claude:** the docs in this folder, with prompts ready to paste. This is the real demo.
- **In the Atelier app:** sections A, B and C, after the six existing ones, in the same input → Claude → output pattern. Use it as the visual explainer and as plan B if the live run fails.

| Demo | For whom | What it shows | Time |
| --- | --- | --- | --- |
| [A. Brief, brandbook, ore](A-account-manager-brief-brandbook-ore.md) | Client service / AM | Claude checks a deliverable against the brief, the brandbook and the allocated hours before it goes to the client | ~10 min |
| [B. Sparring partner pentru designer](B-designer-sparring-partner.md) | Graphic designers | A Claude Project per client answers small brand questions (green/yellow) and sends only the big ones to the client (red), with the client message already written | ~15 min |
| [C. Filtrul de întrebări](C-filtru-intrebari-client.md) | SMM + AM | Before asking the client, the list of questions is cut down to what really needs the client, in one message | ~8 min |

B and C use the same Project. If time is short, run them back to back (~18 min total).

## Client used: Caraiman

The demos run on Caraiman because we have the client brief, the Fortuners strategy and the brandbook. The real tension: the strategy's example captions are in English, while everything in the brandbook (tagline, CTAs, Facebook examples) is in Romanian.

## Before the workshop

- [x] **Caraiman brandbook** (Brand Manual EN, Sept 2024, 110 pages): read. Rules with page numbers are in `materiale/caraiman-brandbook-rezumat.md`.
- [ ] **Brandbook in the Project:** upload the full PDF (27.7 MB). I haven't checked whether that fits Claude's per-file limit. If it doesn't, use the trimmed 49-page version (logo, fonts, colours, KV, brand assets, tone, tagline, NTP, social media). In the trimmed version **page numbers shift**, so on stage cite the section ("Colours", "Social Media"), not the page.
- [ ] **Real files to attach:** the Caraiman 2026 digital brief (PDF) and the Fortuners Caraiman 2026 strategy (deck). These are not in this repo. I worked from a summary, so brief pages and strategy slides must be checked on a dry run.
- [ ] **Hours:** `materiale/caraiman-ore-alocate.csv` and the hours in app section A are illustrative. Replace them with the real scope if Fortuners shares it.
- [ ] Create the Claude Project "Caraiman — sparring partner" (instructions in `materiale/caraiman-proiect-instructiuni.md`) and do a full dry run the day before. Save screenshots of each output as backup.
- [ ] Check before saying it on stage:
  - Sharing a Project with the whole team needs Claude **Team** (or Enterprise). On individual paid plans, each person has their own Projects. This is a good bridge to the Team offer.
  - Who can edit Project files (for the decision log) depends on the sharing permissions.
  - ChatGPT Projects and Gemini Gems can also hold files and instructions. Check current file limits on their paid accounts.

## Folder

```
docs/demo-uri-noi/
  README.md
  A-account-manager-brief-brandbook-ore.md
  B-designer-sparring-partner.md
  C-filtru-intrebari-client.md
  materiale/
    caraiman-proiect-instructiuni.md     # paste into the Project's instructions
    caraiman-brandbook-rezumat.md        # brand rules with page refs, for prep (not for the Project)
    caraiman-jurnal-decizii.md           # decision log, uploaded to the Project
    caraiman-ore-alocate.csv             # illustrative hours, attach in Demo A
  context/
    surse-folosite.md                    # what these demos were built from
```

App code: `src/demos/DemoABrief.jsx`, `src/demos/DemoBSparring.jsx`, `src/demos/DemoCQuestions.jsx`, data in `src/data-noi.js`.

The brandbook PDF itself is not committed. It's a client document, and 27.7 MB doesn't belong in an app repo.
