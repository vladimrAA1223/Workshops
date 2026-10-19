# Demo B — Sparring partner pentru designer: „Nu mai întrebi clientul pentru fiecare detaliu"

**Pentru:** designeri grafici (și social media manageri)
**Durată:** ~15 minute
**Client:** Caraiman
**Instrument:** Claude Projects: un proiect per client, cu brief-ul, brandbook-ul și jurnalul de decizii în fișierele proiectului. *(ChatGPT are Projects, Gemini are Gems, la fel de bune pentru asta. Verifică limitele de fișiere pe conturile lor.)*
**De ce Claude Projects:** contextul clientului stă acolo permanent. Designerul nu mai atașează nimic, doar întreabă.

---

## Problema reală

Designerul are o întrebare mică („pot muta logo-ul?"). O trimite AM-ului, AM-ul o trimite clientului, clientul răspunde peste două zile, apoi vine următoarea întrebare mică. Un vizual trece prin 4-5 runde pentru lucruri pe care brandbook-ul le spunea deja.

**Ideea:** designerul se consultă întâi cu un „sparring partner" care știe brief-ul și brandbook-ul pe de rost.
- Ce e clar în brandbook → decide singur.
- Ce e la limită → decide, notează, AM-ul află.
- Ce schimbă brandul → merge la client, într-un singur mesaj, cu opțiuni.

## Setup (înainte de workshop)

1. Creează un Project în Claude: **„Caraiman — sparring partner"**.
2. În instrucțiunile proiectului, lipește conținutul din `materiale/caraiman-proiect-instructiuni.md`.
3. În fișierele proiectului, încarcă:
   - brief-ul Caraiman 2026
   - strategia Fortuners Caraiman 2026 (pentru piloni, ton, persona)
   - brandbook-ul Caraiman *(până îl avem: `materiale/caraiman-reguli-brand-din-brief.md`)*
   - `materiale/caraiman-jurnal-decizii.md`
4. Fă o rulare de probă cu toate cele 4 întrebări de mai jos și salvează capturi de ecran.

## Live, cu sala

Cere 3-4 întrebări reale de la designeri: „Ce ați întrebat clientul săptămâna trecută și ați așteptat răspunsul?"

Dacă nu vine nimic, folosește întrebările pregătite, în ordinea asta:

| # | Întrebarea (de lipit în proiect) | Ce ar trebui să răspundă |
| --- | --- | --- |
| 1 | `Pot pune tagline-ul „Gust echilibrat, numai bun să-ți tragi sufletul" pe un story de vară?` | **VERDE.** E tagline-ul oficial din brief. |
| 2 | `Pot pune logo-ul jos în dreapta, peste fotografie?` | Până la brandbook: **GALBEN** („nu apare în documente"). Cu brandbook-ul: probabil VERDE sau ROȘU, cu regula citată. |
| 3 | `Pentru postarea de săptămâna asta vreau un peisaj montan dramatic, fără cabană. Merge?` | **ROȘU.** Cabana e asset-ul principal din brief, iar persona din strategie e descrisă „fără peisaje montane dramatice". Scrie și mesajul pentru client. |
| 4 | `Caption-ul îl pot scrie în engleză, ca pe Instagram la branduri de outdoor?` | **ROȘU** sau GALBEN. Tagline-ul e în română, iar strategia are exemple în engleză, deci e o decizie de client. |

### Varianta cu imagine (dacă e timp, +3 min)

Un designer încarcă în proiect o macheta sau o captură de ecran:

```
Uite macheta pentru postarea de concurs. Respectă brandbook-ul? Spune-mi ce schimb eu și ce trebuie să întreb clientul.
```

Claude compară vizual cu regulile din fișiere. Pentru culori exacte (HEX) și dimensiuni, trimite designerul la fișierul sursă, pentru că dintr-o captură nu poate măsura precis.

## Ce ar trebui să iasă

Răspunsuri scurte, mereu în același format:

```
VERDICT: ROȘU
REGULA: Brief Caraiman 2026: asset-ul principal de brand este cabana de munte. Strategie: persona „fără peisaje montane dramatice".
CE FACI: Nu folosi vizualul fără acordul clientului. Mesajul de mai jos poate pleca prin AM.

MESAJ PENTRU CLIENT:
Bună ziua, pentru postarea din săptămâna X avem două variante:
1. Cabana în prim-plan, cu muntele în fundal (în linia brandului).
2. Peisaj montan fără cabană, pentru un ton mai aspirațional.
Recomandăm varianta 1, pentru consecvență cu campania. Ne confirmați până joi?
```

## Momentul „wow"

1. Întrebarea 1 primește VERDE în câteva secunde: „Asta era o zi de așteptare."
2. Întrebarea 3 primește ROȘU **plus mesajul gata scris pentru client**, cu 2 opțiuni și o recomandare.

> „Din patru întrebări, una a plecat la client. Și a plecat într-o formă la care clientul poate răspunde dintr-o singură rundă."

3. Închide bucla: după ce clientul răspunde, adaugi decizia în jurnal. Pune o întrebare asemănătoare și arată că acum răspunsul vine din jurnal.

> „Clientul nu mai primește aceeași întrebare de două ori."

## Plan B

- Capturile de ecran din rularea de probă, într-un slide.
- Proiectul deja deschis într-un al doilea tab, cu răspunsurile de la proba anterioară în istoric.

## De verificat înainte

- Ca să lucreze toată echipa în același proiect e nevoie de **Claude Team** (sau Enterprise). Pe conturile individuale, fiecare își face proiectul lui. Asta e puntea naturală spre oferta Team: un proiect per client.
- Cine poate edita fișierele proiectului (deci jurnalul de decizii) depinde de permisiunile de partajare. Testează pe contul pe care faci demo-ul.
- Claude nu scrie singur în jurnal. Îl actualizează un om (AM-ul) după fiecare răspuns de la client.

---

## Run-of-show (bloc de 15 minute)

| Min | Segment | Ce spui | Pe ecran |
| --- | --- | --- | --- |
| 0:00 | Sondaj | „Ridicați mâna: câte runde are în medie un vizual până la aprobare?" | Slide B1 |
| 1:30 | Problema | „Cele mai multe runde nu sunt pentru idei mari. Sunt pentru logo, culoare, font." | Slide B2 |
| 2:30 | Setup | „Un proiect per client: brief, brandbook, jurnal de decizii. Instrucțiunile sunt trei culori." | Proiectul Caraiman, fișierele și instrucțiunile |
| 4:00 | Live | „Designerii, dați-mi o întrebare pe care ați trimis-o clientului." | Întrebări din sală / pregătite |
| 8:00 | Wow | „Roșu, și mesajul pentru client e deja scris." | Răspunsul la întrebarea 3 |
| 10:00 | Bucla | „Clientul a răspuns. Îl punem în jurnal." | Jurnalul, apoi întrebarea repetată |
| 12:00 | (opțional) Imagine | „Încărcăm macheta." | Varianta cu imagine |
| 14:00 | Concluzie | „Designerul decide mai mult, clientul e întrebat mai rar, dar mai bine." | Slide B3 |

## Slide-uri

**B1** — „Câte runde are un vizual până la aprobare?"
*Note:* Notează cifrele din sală, revino la ele la final.

**B2** — „Verde: decizi tu. Galben: decizi și notezi. Roșu: întrebi clientul."
*Note:* Explică regula în 20 de secunde, apoi treci direct la demo.

**B3** — „Un proiect per client. Clientul nu mai primește aceeași întrebare de două ori."
*Note:* Aici legi oferta Claude Team, fără să vinzi: „Asta merge cel mai bine când toată echipa lucrează în același proiect."
