// Demo-urile pe Caraiman din pachetele de account management și design (fostele A, B, C).
// Numărul și locul lor în site vin din PACKS, în data.js.
// Regulile de brand sunt din Caraiman Brand Manual, EN, sept. 2024 (paginile din PDF-ul complet).
// Fragmentul de strategie și orele din demo-ul A sunt ilustrative: demo-ul live folosește fișierele reale.

export const EXTRA_DEMOS = [
  {
    id: 'brief-ore',
    nav: 'Brief',
    n: 'A',
    title: 'Brief, brandbook și ore',
    lede: 'Înainte să plece strategia la client, cineva trebuie s-o compare cu brief-ul, cu brandbook-ul și cu orele din contract. De obicei, nimeni nu are timp de toate trei.',
    how: [
      'Fragmentul de strategie și tabelul de ore intră împreună.',
      'Claude le compară cu brief-ul și cu brandbook-ul, rând cu rând, cu pagina pentru fiecare regulă.',
      'Ce găsește se împarte în două: ce rezolvăm intern și ce decide clientul.',
    ],
    hook: {
      line: 'Strategia e gata. Trece de brief, de brandbook și de orele din contract?',
      sub: 'Un al doilea cititor care a citit tot: 32 de pagini de brief și 110 de brandbook. Spune și ce e în regulă, nu doar ce e greșit.',
    },
    short: 'Strategia, verificată față de brief, brandbook și ore.',
    client: 'Caraiman',
    period: 'Strategia 2026',
    source: 'Brief, brandbook, ore alocate',
  },
  {
    id: 'sparring',
    nav: 'Sparring',
    n: 'B',
    title: 'Sparring partner pentru designer',
    lede: 'Designerul are o întrebare mică, AM-ul o duce la client și răspunsul vine peste două zile. Apoi vine următoarea întrebare mică.',
    how: [
      'Un proiect Claude per client, cu brief-ul, brandbook-ul și jurnalul de decizii.',
      'Designerul întreabă întâi proiectul. Verde: decide singur. Galben: decide și notează. Roșu: întreabă clientul.',
      'Pentru roșu, mesajul către client e deja scris, cu două opțiuni și o recomandare.',
    ],
    hook: {
      line: 'Câte runde are un vizual până la aprobare? Cele mai multe sunt pentru logo, culoare și font.',
      sub: 'Răspunsul era deja în brandbook. Clientul primește doar întrebările care chiar au nevoie de el.',
    },
    short: 'Cinci întrebări de designer, doar una ajunge la client.',
    client: 'Caraiman',
    period: 'Producție, săptămâna curentă',
    source: 'Brief, brandbook, jurnal de decizii',
  },
  {
    id: 'intrebari',
    nav: 'Întrebări',
    n: 'C',
    title: 'Filtrul de întrebări',
    lede: 'La început de lună pleacă la client șapte întrebări. Jumătate aveau răspuns în brief sau în brandbook.',
    how: [
      'Lista de întrebări intră în același proiect al clientului.',
      'Claude le sortează: au deja răspuns, le rezolvăm noi sau merg la client.',
      'Cele care merg la client pleacă într-un singur mesaj, fiecare cu opțiuni.',
    ],
    hook: {
      line: 'Șapte întrebări pentru client. Câte au deja răspuns în brief?',
      sub: 'Clientul primește un mesaj, nu șapte. Și pare că am citit brief-ul, pentru că chiar l-am citit.',
    },
    short: 'Șapte întrebări devin un singur mesaj cu două decizii.',
    client: 'Caraiman',
    period: 'Planificarea lunii',
    source: 'Brief, brandbook',
  },
]

// status: ok = în regulă, fix = rezolvăm intern, client = decide clientul
export const STATUS = {
  ok: { tone: 'keep', label: 'În regulă' },
  fix: { tone: 'check', label: 'Rezolvăm intern' },
  client: { tone: 'drop', label: 'Decide clientul' },
}

/* ───────────── Demo A: Brief, brandbook și ore ───────────── */

export const STRATEGY_LINES = [
  { id: 's1', kind: 'Ton', text: '„Cabanierul”: direct, cu umor, fără cuvinte mari.' },
  { id: 's2', kind: 'Vizual', text: 'Drumeț cu rucsac, la cabană, cu sticla în mână.' },
  { id: 's3', kind: 'Story', text: 'Logo + „Gust echilibrat, numai bun să-ți tragi sufletul”.' },
  { id: 's4', kind: 'Caption', text: '„Catch your breath on the trail. #CatchYourBreath #Trail”' },
  { id: 's5', kind: 'Volum', text: 'Facebook: 4 postări pe lună, tot anul.' },
  { id: 's6', kind: 'Concursuri', text: '4 concursuri Facebook pe an.' },
]

export const HOURS = [
  { id: 'h1', k: 'Postări Facebook', v: '16 h', note: '4 × 4 h' },
  { id: 'h2', k: 'Concursuri', v: '2 h' },
  { id: 'h3', k: 'Website', v: '8 h' },
  { id: 'h4', k: 'Total pe lună', v: '42 h' },
]

export const FINDINGS = [
  { id: 1, area: 'Brand', status: 'ok', title: 'Tonul „cabanierului”', rule: 'Brandbook: un cabanier cu umor, direct, fără cuvinte pompoase.', ref: 'p. 2, p. 52' },
  { id: 2, area: 'Brand', status: 'ok', title: 'Drumeț la cabană', rule: 'Exemplul de Facebook din brandbook e chiar un drumeț cu rucsac la cabană.', ref: 'p. 110' },
  { id: 3, area: 'Brand', status: 'fix', title: 'Tagline-ul lung lângă logo', rule: 'Lângă logo se folosește varianta scurtă: „Stai să-ți tragi sufletul”.', ref: 'p. 55' },
  { id: 4, area: 'Brand', status: 'client', title: 'Caption în engleză', rule: 'Nu e o regulă explicită, dar tagline-ul, CTA-urile și exemplele de social sunt toate în română.', ref: 'p. 53–55, p. 110' },
  { id: 5, area: 'Brief', status: 'fix', title: 'Volumul din perioada de trial', rule: 'Brief-ul cere 8–10 postări pe lună în programul național de trial, nu 4.', ref: 'brief, Facebook' },
  { id: 6, area: 'Ore', status: 'client', title: 'Orele din lunile de trial', rule: '8–10 postări × 4 h = 32–40 h, față de 16 h alocate. Peste buget cu 16–24 h pe lună.', ref: 'tabelul de ore' },
  { id: 7, area: 'Brief', status: 'ok', title: 'Concursurile', rule: 'Brief-ul cere 4 concursuri Facebook pe an.', ref: 'brief, Facebook' },
]

export const CLIENT_QUESTIONS_A = [
  { q: 'Limba pe social media', options: ['Totul în română, ca în brandbook', 'Headline-uri în română, câteva hashtag-uri în engleză'], rec: 0 },
  { q: 'Lunile de trial', options: ['Extindem orele pe perioada de trial', '8–10 postări în orele actuale, cu formate mai simple'], rec: 0 },
]

/* ───────────── Demo B: Sparring partner pentru designer ───────────── */

// verdict: green = decizi tu, yellow = decizi și notezi, red = întrebi clientul
export const VERDICT = {
  green: { tone: 'keep', label: 'Verde', action: 'Decizi tu' },
  yellow: { tone: 'check', label: 'Galben', action: 'Decizi și notezi' },
  red: { tone: 'drop', label: 'Roșu', action: 'Întrebi clientul' },
}

export const DESIGNER_QUESTIONS = [
  {
    id: 1,
    who: 'Designer · postare concurs',
    q: 'Pot face fundalul roz cu mov, ca să iasă în feed?',
    verdict: 'green',
    answer: 'Nu. Paleta e caldă și naturală, iar culorile stridente, neon sau foarte saturate se evită. Magenta și movul sunt chiar marcate ca greșite.',
    todo: 'Folosește P 714 C, P 725 C sau verdele P 350 C.',
    ref: 'Colours, p. 16',
  },
  {
    id: 2,
    who: 'Designer · story',
    q: 'Pun lângă logo tagline-ul lung, „Gust echilibrat, numai bun să-ți tragi sufletul”?',
    verdict: 'green',
    answer: 'Nu. Lângă logo se folosește varianta scurtă. Cea lungă e pentru locurile unde omul are timp să citească.',
    todo: 'Pune „Stai să-ți tragi sufletul”, centrat sub logo.',
    ref: 'Tagline, p. 54–55',
  },
  {
    id: 3,
    who: 'Designer · carusel',
    q: 'Pot face headline-ul în Montserrat Bold? Se citește mai bine pe mobil.',
    verdict: 'green',
    answer: 'Nu. Titlurile se scriu în Monea Alegante, cu majuscule și contur. Textul în Myriad Pro.',
    todo: 'Monea Alegante pe headline, Myriad Pro Semibold Condensed pe text.',
    ref: 'Font, p. 12–15',
  },
  {
    id: 4,
    who: 'Designer · postare draft',
    q: 'Vreau un vizual în pădure, doar cu paharul de draft, fără cabană. Merge?',
    verdict: 'yellow',
    answer: 'În KV, cabana e elementul principal. Pe Facebook însă se folosesc fotografii cu packshot sau asset-uri de brand, iar manualul are chiar un exemplu cu draft în pădure.',
    todo: 'Merge dacă packshot-ul se vede clar. Notezi în jurnal și îl anunți pe AM.',
    ref: 'Brand KV p. 19, Social Media p. 110',
  },
  {
    id: 5,
    who: 'Designer · calendar noiembrie',
    q: 'Headline-ul și caption-ul le pot scrie în engleză, ca la brandurile de outdoor?',
    verdict: 'red',
    answer: 'Brandbook-ul nu are o regulă explicită. Tagline-ul, CTA-urile și toate exemplele de social sunt în română, iar strategia noastră propune engleză.',
    todo: 'Rămâi pe română până decide clientul. Mesajul de mai jos pleacă prin AM.',
    ref: 'p. 53–55, p. 110',
    message: {
      intro: 'Bună ziua, avem o întrebare despre limba din social media:',
      options: ['Totul în română, ca în brandbook.', 'Headline-uri în română, cu câteva hashtag-uri de nișă în engleză.'],
      close: 'Recomandăm varianta 1, pentru consecvență cu tagline-ul. Ne confirmați până joi, ca să închidem calendarul?',
    },
  },
]

/* ───────────── Demo C: Filtrul de întrebări ───────────── */

// group: a = are deja răspuns, b = rezolvăm noi, c = merge la client
export const QUESTION_GROUPS = {
  a: { tone: 'keep', label: 'Are deja răspuns' },
  b: { tone: 'check', label: 'Rezolvăm noi' },
  c: { tone: 'drop', label: 'Merge la client' },
}

export const CLIENT_LIST = [
  { id: 1, q: 'Ce tagline folosim în comunicare?', group: 'a', answer: 'Două variante: „Stai să-ți tragi sufletul” lângă logo, „Gust echilibrat, numai bun să-ți tragi sufletul” unde e timp de citit.', ref: 'Brandbook p. 54–55' },
  { id: 2, q: 'Putem folosi imagini cu drumeții pe munte?', group: 'a', answer: 'Da. Pe Facebook se folosesc fotografii cu personajele campaniei. Exemplul din manual e chiar un drumeț la cabană.', ref: 'Brandbook p. 110' },
  { id: 3, q: 'Facem concursuri pe Facebook și vara?', group: 'b', answer: 'Brief-ul cere 4 pe an, fără perioadă. Le punem noi în calendar.', ref: 'Brief, Facebook' },
  { id: 4, q: 'Care e persona principală?', group: 'b', answer: 'Persona e livrabilul nostru, cerut în brief. Nu întrebăm clientul ce trebuia să-i dăm noi.', ref: 'Brief, livrabile' },
  { id: 5, q: 'Putem posta și în engleză?', group: 'c', answer: 'Brandbook-ul nu spune explicit, dar totul e în română. Decide clientul.', ref: 'Brandbook p. 53–55, p. 110' },
  { id: 6, q: 'La ce evenimente participă brandul anul acesta?', group: 'a', answer: 'National Meatrolls Championship, AlbaFest & ImagineFest, North Days, Sinaia Forever.', ref: 'Brief, calendar 2026' },
  { id: 7, q: 'Ce buget de promovare avem în perioada de trial?', group: 'c', answer: 'Nu apare nici în brief, nici în brandbook.', ref: 'Nu apare' },
]

export const CLIENT_MESSAGE_C = {
  subject: 'Caraiman: două decizii pentru calendarul de social media',
  intro: 'Bună ziua, ca să închidem calendarul avem nevoie de două decizii de la dumneavoastră:',
  items: [
    { q: 'Limba pe social media', options: ['Totul în română, ca în brandbook', 'Headline-uri în română, câteva hashtag-uri în engleză'], rec: 'Recomandăm prima variantă.' },
    { q: 'Bugetul de promovare în perioada de trial', options: ['Același buget lunar ca în restul anului', 'Buget suplimentar pentru postările de trial'], rec: 'Recomandăm a doua variantă, ca postările de trial să ajungă la cât mai mulți oameni.' },
  ],
  close: 'Celelalte întrebări le-am rezolvat din brief și brandbook. Ne puteți răspunde până joi?',
}
