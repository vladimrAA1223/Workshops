// Exercițiile din sandbox: două pe datele agenției, unul pentru un client nou, fictiv. Fiecare are 15 blocuri: 5 formează procesul corect, 10 sunt capcane plauzibile.
//
// type: core  = pas din procesul corect; `needs` = pașii care trebuie să vină înaintea lui
//       harm  = duce la un rezultat greșit (`effect` spune ce se strică)
//       waste = nu strică cifrele, dar consumă un pas fără folos (`effect` spune de ce)
// manual: pas făcut de mână, lent
// cat: categoria vizuală a blocului (nu spune nimic despre corectitudine)
//
// Pentru blocurile core, `out` descrie ce apare în rezultat:
//   ok      = pasul e la locul lui
//   order   = pasul e acolo, dar fără pașii necesari înaintea lui
//   missing = pasul lipsește

import { MENTIONS, RAW_NUMBERS } from '../data'

export const CHALLENGES = [
  {
    id: 'c1-monitorizare',
    part: 'inainte',
    short: 'Monitorizare',
    title: 'Câte vizualizări reale a avut ADAMA?',
    brief:
      'Clientul ADAMA vrea să știe câte vizualizări despre compania lui au apărut în 1–15 octombrie. Exportul de monitorizare are 12 mențiuni și 22.215 vizualizări raportate.',
    outputTitle: 'Cifra de vizualizări pentru client',
    data: { kind: 'mentions' },
    blocks: [
      { id: 'm-load', cat: 'date', type: 'core', label: 'Încarcă exportul complet de monitorizare',
        out: { ok: 'Lucrezi pe toate cele 12 mențiuni din export.', missing: 'Nu ai încărcat exportul: lucrezi pe date incomplete.' } },
      { id: 'm-read', cat: 'analiza', type: 'core', label: 'Citește fiecare mențiune în context', needs: ['m-load'],
        out: { ok: 'Fiecare mențiune e citită: se vede că „Adama” e uneori fotbalist sau Adam și Eva.', order: 'Citești mențiunile înainte să ai exportul complet.', missing: 'Mențiunile nu sunt citite în context; potrivirea pe cuvânt rămâne singurul criteriu.' } },
      { id: 'm-classify', cat: 'analiza', type: 'core', label: 'Clasifică: despre ADAMA, zgomot sau neclar, cu motiv', needs: ['m-read'],
        out: { ok: '5 mențiuni păstrate, 4 eliminate, 3 de verificat, fiecare cu motivul scris.', order: 'Clasificarea e făcută fără să fi citit mențiunile: motivele nu sunt de încredere.', missing: 'Fără clasificare, fotbaliștii și Adam și Eva rămân în raport.' } },
      { id: 'm-recalc', cat: 'calcul', type: 'core', label: 'Recalculează vizualizările doar pe mențiunile sigure', needs: ['m-classify'],
        out: { ok: 'Vizualizări sigur despre ADAMA: 7.946 (36%) din 22.215.', order: 'Cifra e recalculată înainte de clasificare, deci include încă zgomot.', missing: 'Nu s-a recalculat nimic: clientul primește cifra brută.' } },
      { id: 'm-flag', cat: 'echipa', type: 'core', label: 'Trimite mențiunile neclare echipei pentru verificare', needs: ['m-classify'],
        out: { ok: 'Cele 3 mențiuni neclare (7.898 vizualizări) ajung la echipă pentru decizie.', order: 'Trimiți „neclarele” înainte să știi care sunt.', missing: '7.898 de vizualizări neclare nu sunt verificate de nimeni.' } },

      { id: 'm-keyword', cat: 'date', type: 'waste', label: 'Filtrează exportul după cuvântul „ADAMA”',
        effect: 'Exportul e deja filtrat pe acest cuvânt; zgomotul a intrat tocmai așa.' },
      { id: 'm-traore', cat: 'analiza', type: 'waste', label: 'Elimină automat mențiunile cu „Adama Traoré”',
        effect: 'Regula prinde doar 2 din cele 4 mențiuni de zgomot; Prosport și Kanal D rămân.' },
      { id: 'm-dropunclear', cat: 'analiza', type: 'harm', label: 'Elimină toate mențiunile neclare',
        effect: 'Pierzi 7.898 de vizualizări care pot fi reale, fără să le verifice cineva.' },
      { id: 'm-total', cat: 'livrare', type: 'harm', label: 'Raportează totalul de 22.215 vizualizări',
        effect: 'Clientul primește 22.215, deși doar 36% sunt sigur despre el.' },
      { id: 'm-addunclear', cat: 'calcul', type: 'harm', label: 'Adună neclarele la vizualizările sigure',
        effect: 'Raportezi 15.844, cu mențiuni pe care nu le-a verificat nimeni.' },
      { id: 'm-excel', cat: 'calcul', type: 'waste', manual: true, label: 'Numără manual mențiunile în Excel',
        effect: 'Numărătoarea nu spune care mențiuni sunt despre ADAMA. Pas manual, lent.' },
      { id: 'm-period', cat: 'date', type: 'waste', label: 'Cere un export nou, pe toată luna',
        effect: 'Clientul a întrebat de 1–15 octombrie.' },
      { id: 'm-translate', cat: 'analiza', type: 'waste', label: 'Traduce toate mențiunile în engleză',
        effect: 'Nu schimbă nicio decizie.' },
      { id: 'm-chart', cat: 'livrare', type: 'waste', label: 'Fă un grafic cu evoluția zilnică',
        effect: 'Arată bine, dar nu răspunde la întrebare.' },
      { id: 'm-mail', cat: 'livrare', type: 'waste', label: 'Scrie direct mailul către client',
        effect: 'Mailul vine înainte să existe o cifră corectă de pus în el.' },
    ],
    followup: {
      question: 'Ce îi comunici clientului despre vizualizări?',
      options: [
        '22.215 vizualizări, cât arată exportul',
        '7.946 sigur despre ADAMA, plus 7.898 încă în verificare',
        '15.844, sigure și neclare împreună',
        '6.371, după eliminarea zgomotului',
      ],
      correct: 1,
      explain: 'Doar 7.946 sunt sigur despre ADAMA. Neclarele se verifică, nu se adună și nu se șterg.',
    },
  },

  {
    id: 'c2-raport',
    part: 'dupa',
    short: 'Raport',
    title: 'Raportul spune că engagementul a crescut',
    brief:
      'Raportul Socialinsider pentru ADAMA (Facebook, 1–15 octombrie) arată engagement rate 2,05%, în creștere de la 0,65%. Mâine e ședința cu clientul. Pregătește cifrele corecte.',
    outputTitle: 'Cifrele pentru ședința cu clientul',
    data: { kind: 'report' },
    blocks: [
      { id: 'r-raw', cat: 'date', type: 'core', label: 'Exportă datele brute ale postărilor',
        out: { ok: 'Ai datele brute: 3 postări, 54.211 reach, 36 interacțiuni, 14.663 vizualizări.', missing: 'Fără datele brute nu ai din ce recalcula.' } },
      { id: 'r-formula', cat: 'analiza', type: 'core', label: 'Verifică formula: interacțiuni împărțit la reach', needs: ['r-raw'],
        out: { ok: 'Formula e verificată: engagement pe reach, nu pe urmăritori.', order: 'Verifici formula fără date pe care s-o aplici.', missing: 'Formula nu e verificată; nu știi ce a calculat raportul.' } },
      { id: 'r-recalc', cat: 'calcul', type: 'core', label: 'Recalculează fiecare indicator din datele brute', needs: ['r-raw', 'r-formula'],
        out: { ok: 'Engagement real 0,07% (36 / 54.211). KALIF 41.676 reach. Vizualizări 14.663. Urmăritori −5.', order: 'Recalculezi înainte să ai datele sau formula: cifrele pot fi tot greșite.', missing: 'Nicio cifră nu e recalculată.' } },
      { id: 'r-compare', cat: 'analiza', type: 'core', label: 'Compară cu raportul și marchează diferențele', needs: ['r-recalc'],
        out: { ok: '4 din 4 cifre-cheie din raport sunt marcate ca greșite.', order: 'Compari înainte să ai cifrele corecte.', missing: 'Nu se vede ce era greșit în raport.' } },
      { id: 'r-explain', cat: 'livrare', type: 'core', label: 'Scrie explicația pentru fiecare corecție', needs: ['r-compare'],
        out: { ok: 'Fiecare corecție are explicația lângă ea, gata pentru ședință.', order: 'Explicațiile sunt scrise înainte să știi ce diferențe există.', missing: 'Corecțiile nu sunt explicate; clientul va întreba de ce cifrele s-au schimbat.' } },

      { id: 'r-copy', cat: 'date', type: 'harm', label: 'Copiază cifrele din rezumatul raportului',
        effect: 'La client ajunge 2,05%, deși engagementul real e 0,07%.' },
      { id: 'r-followers', cat: 'calcul', type: 'harm', label: 'Calculează engagementul pe numărul de urmăritori',
        effect: 'Alt indicator decât cel din raport: comparația nu mai e validă.' },
      { id: 'r-round', cat: 'calcul', type: 'harm', label: 'Rotunjește toate procentele la o zecimală',
        effect: '0,07% devine 0,1%: o eroare de aproape 50% la cifra principală.' },
      { id: 'r-regen', cat: 'date', type: 'waste', label: 'Regenerează raportul din Socialinsider',
        effect: 'Primești aceleași cifre greșite, încă o dată.' },
      { id: 'r-manual', cat: 'calcul', type: 'waste', manual: true, label: 'Recalculează manual, postare cu postare, pe calculator',
        effect: 'Ajungi la aceleași cifre, mult mai încet. Pas manual.' },
      { id: 'r-hide', cat: 'livrare', type: 'harm', label: 'Scoate din raport indicatorii care au scăzut',
        effect: 'Scăderea e ascunsă; clientul o va vedea oricum în contul lui.' },
      { id: 'r-bench', cat: 'analiza', type: 'waste', label: 'Adaugă benchmark-uri din industrie',
        effect: 'Util altă dată; acum cifrele de bază sunt greșite.' },
      { id: 'r-period', cat: 'date', type: 'waste', label: 'Extinde perioada la toată luna octombrie',
        effect: 'Ședința e despre 1–15 octombrie.' },
      { id: 'r-note', cat: 'livrare', type: 'harm', label: 'Trimite raportul automat, cu o notă că poate conține erori',
        effect: 'Pasezi problema clientului, cu numele agenției pe raport.' },
      { id: 'r-chart', cat: 'livrare', type: 'waste', label: 'Fă un grafic cu evoluția urmăritorilor',
        effect: 'Nu corectează nicio cifră.' },
    ],
    followup: {
      question: 'Clientul întreabă: engagementul a crescut sau a scăzut?',
      options: [
        'A crescut, de la 0,65% la 2,05%',
        'A scăzut: real e 0,07% pe reach',
        'Nu se poate spune fără benchmark-uri',
        'A rămas aproximativ constant',
      ],
      correct: 1,
      explain: '36 de interacțiuni la 54.211 reach înseamnă 0,07%. Raportul automat greșea direcția.',
    },
  },
  {
    id: 'n1-client-nou',
    part: 'dupa',
    short: 'Client nou',
    isNew: true,
    title: 'Primul plan pentru un client nou',
    brief:
      'Livada Ilinca, un producător mic de gemuri și siropuri din Argeș, devine clientul agenției. Vrea mai multe comenzi în magazinul online și are un buget de 3.000 € pe lună. Pregătește primul plan.',
    outputTitle: 'Planul pentru Livada Ilinca',
    data: { kind: 'newclient' },
    blocks: [
      { id: 'n-goal', cat: 'date', type: 'core', label: 'Citește brief-ul și notează obiectivul măsurabil',
        out: { ok: 'Obiectiv: de la 210 la 400 de comenzi online pe lună, în 6 luni.', missing: 'Nu e clar ce înseamnă succes: planul nu are un obiectiv măsurabil.' } },
      { id: 'n-audit', cat: 'analiza', type: 'core', label: 'Auditează canalele existente: urmăritori, frecvență, ultima postare', needs: ['n-goal'],
        out: { order: 'Auditezi canalele fără să știi obiectivul: nu știi ce cifre contează.', ok: 'Facebook: 1.840 urmăritori, ultima postare acum 4 luni. Instagram: 620 urmăritori, 2 postări pe lună.', missing: 'Nu știi de unde pornești: canalele existente nu sunt auditate.' } },
      { id: 'n-sources', cat: 'analiza', type: 'core', label: 'Leagă obiectivul de date: de unde vin comenzile azi', needs: ['n-goal', 'n-audit'],
        out: { ok: '70% din comenzi vin din Facebook (147 din 210), deși pagina e inactivă de 4 luni. Instagram aduce 21.', order: 'Cauți sursa comenzilor fără obiectiv sau fără audit: nu știi ce compari.', missing: 'Nu se vede că Facebook aduce deja 70% din comenzi; planul poate merge pe canalul greșit.' } },
      { id: 'n-plan', cat: 'livrare', type: 'core', label: 'Propune planul: canale, frecvență, buget și KPI lunar', needs: ['n-sources'],
        out: { ok: 'Facebook canal principal, Instagram pentru imagine. Bugetul de 3.000 € împărțit pe canale. KPI: cu 32 de comenzi mai mult în fiecare lună.', order: 'Planul e scris înainte să știi de unde vin comenzile: canalele și bugetul sunt ghicite.', missing: 'Nu există un plan concret de prezentat clientului.' } },
      { id: 'n-validate', cat: 'echipa', type: 'core', label: 'Validează planul cu echipa și cu clientul înainte de producție', needs: ['n-plan'],
        out: { ok: 'Planul e validat înainte să se producă prima postare.', order: 'Validezi un plan care nu e terminat.', missing: 'Producția începe pe un plan pe care clientul nu l-a aprobat.' } },

      { id: 'n-copy', cat: 'date', type: 'harm', label: 'Pornește de la strategia făcută pentru ADAMA',
        effect: 'Alt client, altă piață, alt obiectiv: planul nu se potrivește.' },
      { id: 'n-produce', cat: 'livrare', type: 'harm', label: 'Începe direct să produci postări',
        effect: 'Conținut fără obiectiv și fără plan; nu știi ce măsori.' },
      { id: 'n-allnets', cat: 'date', type: 'waste', label: 'Deschide conturi pe TikTok, Pinterest, LinkedIn și X',
        effect: 'Patru canale noi de întreținut, deși 70% din comenzi vin din Facebook.' },
      { id: 'n-influencer', cat: 'calcul', type: 'harm', label: 'Pune tot bugetul pe un influencer cunoscut',
        effect: '3.000 € pe o singură colaborare, fără date că aduce comenzi.' },
      { id: 'n-likes', cat: 'calcul', type: 'harm', label: 'Fixează KPI-ul în like-uri și urmăritori noi',
        effect: 'Clientul măsoară comenzi; like-urile nu îi spun dacă planul funcționează.' },
      { id: 'n-screens', cat: 'analiza', type: 'waste', manual: true, label: 'Fă captură de ecran la fiecare postare veche',
        effect: 'Arhivă, nu audit: nu produce nicio cifră. Pas manual, lent.' },
      { id: 'n-newbrief', cat: 'echipa', type: 'waste', label: 'Cere clientului un brief nou, mai detaliat',
        effect: 'Brief-ul are deja obiectivul, bugetul și vânzările pe surse.' },
      { id: 'n-promise', cat: 'livrare', type: 'harm', label: 'Promite dublarea vânzărilor în 3 luni',
        effect: 'Obiectivul clientului e pe 6 luni; promisiunea nu are nicio bază.' },
      { id: 'n-colors', cat: 'livrare', type: 'waste', label: 'Alege paleta de culori și fonturile campaniei',
        effect: 'Util mai târziu; nu decide nimic din plan.' },
      { id: 'n-abroad', cat: 'analiza', type: 'waste', label: 'Analizează branduri de gemuri din alte țări',
        effect: 'Interesant, dar clientul vinde online în România.' },
    ],
    followup: {
      question: 'În medie, cu câte comenzi trebuie să crească vânzările în fiecare lună ca să atingă obiectivul?',
      options: ['Aproximativ 16', 'Aproximativ 32', 'Aproximativ 67', '190'],
      correct: 1,
      explain: 'Diferența e 400 − 210 = 190 de comenzi, în 6 luni: aproximativ 32 în plus în fiecare lună.',
    },
  },
]

// Clientul nou e fictiv: Livada Ilinca nu există. Cifrele sunt construite să se verifice între ele.
export const NEW_CLIENT = {
  name: 'Livada Ilinca',
  about: 'Gemuri și siropuri din Argeș, vândute în magazinul online propriu.',
  brief: [
    ['Obiectiv', 'De la 210 la 400 de comenzi online pe lună, în 6 luni'],
    ['Buget', '3.000 € pe lună, pentru producție și promovare'],
    ['Public', 'Familii din orașe mari, 30–55 de ani'],
  ],
  channels: [
    ['Facebook', '1.840 urmăritori, ultima postare acum 4 luni'],
    ['Instagram', '620 urmăritori, 2 postări pe lună'],
    ['Magazin online', '210 comenzi pe lună, coș mediu 96 lei'],
  ],
  orders: [
    ['Facebook', 147],
    ['Căutare Google', 30],
    ['Instagram', 21],
    ['Direct', 12],
  ],
}

// Primul exercițiu se face înainte de demo-uri, ultimele două după.
export const PARTS = {
  inainte: { label: 'Înainte de demo-uri' },
  dupa: { label: 'După demo-uri' },
}
export const partOf = (part) => CHALLENGES.filter((c) => c.part === part)

// Datele afișate pentru fiecare exercițiu
export const CHALLENGE_DATA = { MENTIONS, RAW_NUMBERS, NEW_CLIENT }

// Amestecare deterministă, ca toți participanții să vadă blocurile în aceeași ordine
export function paletteOrder(challenge) {
  let seed = [...challenge.id].reduce((s, c) => s * 31 + c.charCodeAt(0), 7) >>> 0
  const rand = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32)
  const arr = [...challenge.blocks]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}
