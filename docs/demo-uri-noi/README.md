# Fortuners workshop: new demos A, B, C

Standalone additions. The existing demos (incl. Demo 1 ADAMA) are untouched.

| Demo | For whom | What it shows | Time |
| --- | --- | --- | --- |
| [A. Brief, brandbook, ore](A-account-manager-brief-brandbook-ore.md) | Client service / AM | Claude checks a deliverable against the brief, the brandbook and the allocated hours before it goes to the client | ~10 min |
| [B. Sparring partner pentru designer](B-designer-sparring-partner.md) | Graphic designers | A Claude Project per client answers small brand questions (green/yellow), sends only the big ones to the client (red), with the client message pre-written | ~15 min |
| [C. Filtrul de întrebări](C-filtru-intrebari-client.md) | SMM + AM | Before asking the client, the list of questions is cut to what really needs the client, in one message | ~8 min |

B and C use the same Project, so if time is short run them back to back (~18 min total).

## Client used: Caraiman

All three demos run on Caraiman because we have the client brief (32 pages) and the Fortuners strategy, and there is a real tension between them (mountain cabin + Romanian tagline in the brief vs. English hiking captions in the strategy).

## Before the workshop

- [ ] **Caraiman brandbook** — Vladimir brings it. Until then the demos use `materiale/caraiman-reguli-brand-din-brief.md`, a stand-in built only from what the brief says. Replace it, then re-run all prompts once.
- [ ] **Real files to attach:** the Caraiman 2026 digital brief (PDF) and the Fortuners Caraiman 2026 digital strategy (deck). These are not in this repo; I only had a summary of them, so page numbers in the outputs must be checked on the real run.
- [ ] **Hours** — `materiale/caraiman-ore-alocate.csv` is illustrative. Replace with the real scope/Basecamp estimate if Fortuners shares one.
- [ ] Create the Claude Project "Caraiman — sparring partner" (instructions in `materiale/caraiman-proiect-instructiuni.md`) and do a full dry run the day before. Save screenshots/PDFs of each output as backup.
- [ ] Check before saying on stage:
  - Sharing a Project with the whole team needs Claude **Team** (or Enterprise). On individual paid plans each person has their own Projects. Good bridge to the Team offer.
  - Who can edit Project files (for the decision log) depends on the sharing permissions you set.
  - ChatGPT Projects and Gemini Gems can also hold files and instructions; check current file limits on their paid accounts.

## Folder

```
demo-uri-noi/
  README.md
  A-account-manager-brief-brandbook-ore.md
  B-designer-sparring-partner.md
  C-filtru-intrebari-client.md
  materiale/
    caraiman-proiect-instructiuni.md     # paste into the Project's instructions
    caraiman-reguli-brand-din-brief.md   # stand-in until the brandbook arrives
    caraiman-jurnal-decizii.md           # decision log, lives in the Project
    caraiman-ore-alocate.csv             # illustrative hours, attach in Demo A
  context/
    surse-folosite.md                    # what these demos were built from
```
