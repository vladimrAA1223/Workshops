// Filtrul de întrebări (fostul demo C), pe Caraiman.
// Numărul și locul lor în site vin din PACKS, în data.js.
// Regulile de brand sunt din Caraiman Brand Manual, EN, sept. 2024 (paginile din PDF-ul complet).

export const EXTRA_DEMOS = [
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
