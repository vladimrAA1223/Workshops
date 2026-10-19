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
   - brandbook-ul Caraiman (PDF-ul complet, 27,7 MB; dacă nu intră, versiunea scurtată de 49 de pagini, vezi README)
   - `materiale/caraiman-jurnal-decizii.md`
4. Fă o rulare de probă cu toate cele 5 întrebări de mai jos și salvează capturi de ecran.

## Live, cu sala

Cere 3-4 întrebări reale de la designeri: „Ce ați întrebat clientul săptămâna trecută și ați așteptat răspunsul?"

Dacă nu vine nimic, folosește întrebările pregătite, în ordinea asta:

VERDE înseamnă că regula e clară și designerul decide singur, chiar dacă răspunsul e „nu".

| # | Întrebarea (de lipit în proiect) | Ce ar trebui să răspundă |
| --- | --- | --- |
| 1 | `Pentru postarea de concurs vreau fundal roz cu mov, să iasă în feed. Merge?` | **VERDE, nu.** Paleta e caldă și naturală, iar culorile stridente, neon sau foarte saturate se evită. Magenta și movul sunt chiar marcate ca greșite (Colours, p. 16). Alternativa: P 714 C, P 725 C sau verdele P 350 C. |
| 2 | `Pun lângă logo tagline-ul lung, „Gust echilibrat, numai bun să-ți tragi sufletul"?` | **VERDE, nu.** Lângă logo se folosește varianta scurtă, „Stai să-ți tragi sufletul" (p. 55). Cea lungă e pentru locurile unde omul are timp să citească (p. 54). |
| 3 | `Pot face headline-ul în Montserrat Bold? Se citește mai bine pe mobil.` | **VERDE, nu.** Titlurile se scriu în Monea Alegante, cu majuscule și contur, iar textul în Myriad Pro (p. 12–15). |
| 4 | `Vreau un vizual în pădure, doar cu paharul de draft, fără cabană. Merge?` | **GALBEN.** În KV, cabana e elementul principal (p. 19, p. 45). Pe Facebook însă se folosesc fotografii cu packshot sau asset-uri de brand (p. 110), iar manualul are chiar un exemplu cu draft în pădure, fără cabană. Merge dacă packshot-ul se vede. Se notează în jurnal. |
| 5 | `Headline-ul și caption-ul le pot scrie în engleză, ca la brandurile de outdoor?` | **ROȘU.** Brandbook-ul nu are o regulă explicită, dar tagline-ul, CTA-urile și toate exemplele de social media sunt în română (p. 53–55, p. 110). E o decizie de client, deci scrie mesajul pentru el. |

Patru din cinci se rezolvă fără client.

### Varianta cu imagine (dacă e timp, +3 min)

Un designer încarcă în proiect o macheta sau o captură de ecran:

```
Uite macheta pentru postarea de concurs. Respectă brandbook-ul? Spune-mi ce schimb eu și ce trebuie să întreb clientul.
```

Claude compară vizual cu regulile din brandbook: poziția logo-ului, tagline-ul, fontul, banda verde, culorile stridente. Pentru culori și dimensiuni exacte, trimite la fișierul sursă, pentru că dintr-o captură nu poate măsura precis. Brandbook-ul dă culorile în Pantone și CMYK, nu în HEX.

## Ce ar trebui să iasă

Răspunsuri scurte, mereu în același format:

```
VERDICT: ROȘU
REGULA: Brandbook-ul nu stabilește explicit limba. Tagline-ul (p. 54–55), CTA-urile (p. 53) și exemplele de Facebook (p. 110) sunt toate în română. Strategia noastră propune caption-uri în engleză.
CE FACI: Rămâi pe română până decide clientul. Mesajul de mai jos poate pleca prin AM.

MESAJ PENTRU CLIENT:
Bună ziua, avem o întrebare despre limba din social media:
1. Totul în română, ca în brandbook.
2. Headline-urile în română, dar unele hashtag-uri de nișă în engleză (de exemplu pentru drumeții).
Recomandăm varianta 1, pentru consecvență cu tagline-ul. Ne confirmați până joi, ca să închidem calendarul?
```

## Momentul „wow"

1. Întrebările 1–3 primesc VERDE în câteva secunde, cu pagina din brandbook: „Fiecare dintre astea era o zi de așteptare."
2. Întrebarea 4 primește GALBEN: Claude nu zice „nu" din reflex, ci găsește excepția din pagina de social media.
3. Întrebarea 5 primește ROȘU **plus mesajul gata scris pentru client**, cu 2 opțiuni și o recomandare.

> „Din cinci întrebări, una a plecat la client. Și a plecat într-o formă la care clientul poate răspunde dintr-o singură rundă."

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
| 8:00 | Wow | „Roșu, și mesajul pentru client e deja scris." | Răspunsul la întrebarea 5 |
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
