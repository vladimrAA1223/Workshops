# Demo A — „Trece de brief, de brandbook și de ore?"

**Pentru:** client service / account manageri
**Durată:** ~10 minute
**Client:** Caraiman
**Instrument:** Claude, cu fișiere atașate. *(ChatGPT și Gemini fac același lucru dacă încarci fișierele.)*
**De ce Claude:** citește în aceeași conversație un brief de 32 de pagini, un deck de strategie și un tabel, și îți spune unde se contrazic.

---

## Problema reală

Înainte să plece o strategie sau un calendar la client, cineva citește brief-ul de 32 de pagini și verifică manual dacă am acoperit tot. Brandbook-ul se verifică „din ochi". Iar orele se depășesc fără să observe nimeni până la sfârșitul lunii.

## Ce atașezi

1. Brief-ul Caraiman 2026 (PDF)
2. Strategia Fortuners Caraiman 2026 (deck / PDF)
3. Brandbook-ul Caraiman (PDF; dacă e prea mare pentru o conversație, versiunea scurtată de 49 de pagini)
4. `materiale/caraiman-ore-alocate.csv`

## Promptul (de lipit)

```
Ești account manager senior la o agenție digitală din București. Ai atașat: brief-ul clientului Caraiman, strategia noastră pentru 2026, regulile de brand și tabelul cu orele alocate pe lună.

Fă 3 verificări:

1. BRIEF. Tabel: fiecare livrabil cerut în brief → Acoperit / Parțial / Lipsește / Contrazice. Spune unde apare în brief (pagina) și unde în strategie (slide-ul).

2. BRAND. Listează tot ce din strategie nu se potrivește cu regulile de brand: limbă, ton, asset-uri de brand, vizual. Pentru fiecare: ce spune regula, ce am pus noi, cât de grav e.

3. ORE. Pentru fiecare livrabil din strategie: ore estimate pe lună vs. ore alocate în tabel. Marchează ce depășește. Ține cont că volumul se schimbă în perioada de trial.

La final, împarte tot ce ai găsit în două:
(a) Rezolvăm intern înainte de trimitere.
(b) Trebuie decis cu clientul — maxim 3 întrebări, fiecare cu 2 opțiuni și recomandarea ta.

Reguli: nu inventa cifre, pagini sau citate. Dacă ceva nu apare în documente, scrie „nu apare".
```

## Extensie live (opțional, +2 min): „Intră în ore?"

Cere cuiva din sală o cerere tipică de client care „vine pe ușa din spate". Dacă nu vine nimic, folosește:

```
Clientul ne scrie: „Putem avea și 3 variante de reel pentru fiecare postare din perioada de trial, ca să alegem noi?"
Intră în orele alocate? Dacă nu, câte ore în plus ar fi pe lună și ce răspuns îi dăm clientului? Scrie răspunsul în 4-5 rânduri, politicos, cu o variantă care încape în buget.
```

## Ce ar trebui să iasă

Brandbook-ul l-am citit, dar brief-ul și strategia le-am lucrat din rezumat. Paginile din brief și slide-urile din strategie se confirmă la rularea de probă. Ce ar trebui să apară:

- **Limba (de decis cu clientul):** strategia are caption-uri exemplu în engleză (#CatchYourBreath, #Trail). Brandbook-ul nu are o regulă explicită de limbă, dar tagline-ul (p. 54–55), CTA-urile (p. 53) și exemplele de Facebook (p. 110) sunt toate în română.
- **Drumeția e în regulă:** brandbook-ul are chiar un exemplu de Facebook cu un drumeț cu rucsac la cabană (p. 110). Dacă Claude semnalează imaginile de drumeție ca încălcare, corectează-l pe scenă: „Vedeți? De-asta verifică un om."
- **Ton:** cabanierul din strategie se potrivește cu brandbook-ul („cabanier cu umor", direct, fără cuvinte pompoase, p. 2 și p. 52). Ar trebui să apară ca acoperit.
- **Persona vs. vizual (intern):** persona din strategie e un bărbat de 40–60 de ani, atent la preț, „fără peisaje montane dramatice", dar postările exemplu sunt de drumeție. E o neconcordanță internă, nu de brandbook.
- **Ore:** brief-ul cere 4 postări/lună off-season, dar 8–10 în perioada de trial național (vara). Dacă orele sunt alocate pe 4 postări, lunile de vară depășesc.
- **Livrabile de verificat:** platforma Food sub noua platformă de equity, cele 4 concursuri pe an, managementul site-ului, ghidurile de conținut pentru agenția de brand. Claude trebuie să spună pentru fiecare dacă e acoperit.
- **Partea (b):** 2–3 întrebări pentru client, de tipul „Caption-urile rămân în română sau acceptați engleza pe anumite formate? Opțiunea 1… Opțiunea 2… Recomandăm…".

## Momentul „wow"

Arată rândul cu caption-urile în engleză, lângă pagina din brandbook unde totul e în română.

> „Întrebarea asta ar fi venit de la client, după ce trimiteam. Acum o punem noi, înainte, cu opțiuni."

Apoi arată rândul cu tonul, marcat ca acoperit: Claude nu găsește doar probleme, confirmă și ce e bine.

Apoi tabelul cu orele, rândul cu perioada de trial:

> „Și aici e diferența dintre o lună profitabilă și una pe care o lucrăm gratis."

## Plan B

- Rulează promptul cu o zi înainte, salvează rezultatul ca PDF și ține-l deschis într-un tab.
- Dacă fișierele sunt prea mari pentru o conversație, atașează doar brief-ul și tabelul cu ore și sari peste verificarea de brand.

---

## Run-of-show (bloc de 10 minute)

| Min | Segment | Ce spui | Pe ecran |
| --- | --- | --- | --- |
| 0:00 | Întrebare către sală | „Cine a trimis vreodată o strategie și a primit înapoi «dar în brief scria altfel»?" | Slide A1 |
| 1:00 | Setup | „Patru fișiere: brief, strategie, reguli de brand, ore. Le dăm pe toate deodată." | Claude, fișierele atașate |
| 2:00 | Rulare | „Îi cer trei verificări și să separe ce rezolvăm noi de ce decide clientul." | Promptul, apoi răspunsul care curge |
| 4:00 | Wow 1 | „Uitați-vă aici: brandbook-ul e tot în română, caption-urile noastre în engleză." | Rândul de brand |
| 5:30 | Wow 2 | „Și orele: vara depășim." | Tabelul de ore |
| 7:00 | Extensie | „Spuneți-mi o cerere de client care nu era în contract." | Promptul „Intră în ore?" |
| 9:00 | Concluzie | „Nu înlocuiește AM-ul. Îi dă un al doilea cititor care a citit tot." | Slide A2 |

## Slide-uri

**A1** — „Brief: 32 de pagini. Timp de verificare: ?"
*Note:* Întreabă cât durează azi verificarea manuală. Lasă 2-3 răspunsuri.

**A2** — „Al doilea cititor: brief, brand, ore. Înainte de trimitere."
*Note:* Spune clar că deciziile din lista (b) rămân ale AM-ului și ale clientului.
