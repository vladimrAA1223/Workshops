// Provocările din sandbox. Fiecare are 15 blocuri: 5 formează procesul corect, 10 sunt capcane plauzibile.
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

import { MENTIONS, COMPETITOR_POSTS, PROPOSAL, RAW_NUMBERS } from '../data'

export const CHALLENGES = [
  {
    id: 'c1-monitorizare',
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
    id: 'c3-audit',
    short: 'Audit',
    title: 'Auditul competitorului Ciucaș',
    brief:
      'Ai 14 postări Ciucaș din septembrie, de pe 4 canale. Echipa are nevoie de un audit: rolul fiecărui canal, frecvența, pilonii de conținut, tonul și cât e organic sau plătit.',
    outputTitle: 'Tabelul de audit',
    data: { kind: 'posts' },
    blocks: [
      { id: 'a-collect', cat: 'date', type: 'core', label: 'Adună toate postările din perioadă, de pe toate canalele',
        out: { ok: '14 postări din septembrie, de pe Facebook, Instagram, TikTok și YouTube.', missing: 'Nu ai toate postările: auditul pleacă de la un eșantion incomplet.' } },
      { id: 'a-group', cat: 'analiza', type: 'core', label: 'Grupează postările pe canal', needs: ['a-collect'],
        out: { ok: 'Postările sunt grupate pe cele 4 canale.', order: 'Grupezi înainte să ai toate postările.', missing: 'Postările nu sunt grupate pe canal; tabelul nu are rânduri.' } },
      { id: 'a-count', cat: 'calcul', type: 'core', label: 'Numără postările pe lună, pe fiecare canal', needs: ['a-group'],
        out: { ok: 'Frecvență: Facebook 5, Instagram 5, TikTok 3, YouTube 1 pe lună.', order: 'Numeri înainte să grupezi: frecvența pe canal nu iese corect.', missing: 'Lipsește frecvența pe canal.' } },
      { id: 'a-classify', cat: 'analiza', type: 'core', label: 'Clasifică pilonul, tonul și promovarea fiecărei postări', needs: ['a-collect'],
        out: { ok: 'Piloni, ton și organic / plătit pentru fiecare postare: 8 organice, 6 plătite.', order: 'Clasifici fără să ai toate postările.', missing: 'Lipsesc pilonii, tonul și împărțirea organic / plătit.' } },
      { id: 'a-validate', cat: 'echipa', type: 'core', label: 'Echipa validează tabelul și scrie concluziile', needs: ['a-count', 'a-classify'],
        out: { ok: 'Echipa validează tabelul și trage concluziile, pe date complete.', order: 'Concluziile sunt scrise înainte ca tabelul să fie complet.', missing: 'Nimeni din echipă nu a validat tabelul.' } },

      { id: 'a-biggest', cat: 'date', type: 'harm', label: 'Analizează doar canalul cu cei mai mulți urmăritori',
        effect: 'Lipsesc 3 din 4 canale din audit.' },
      { id: 'a-excel', cat: 'calcul', type: 'waste', manual: true, label: 'Numără postările manual, în Excel',
        effect: 'Aceeași numărătoare, mult mai încet. Pas manual.' },
      { id: 'a-organic', cat: 'analiza', type: 'harm', label: 'Presupune că toate postările sunt organice',
        effect: '6 postări plătite apar ca organice; strategia de promovare nu se vede.' },
      { id: 'a-lastyear', cat: 'date', type: 'harm', label: 'Pornește de la auditul de anul trecut',
        effect: 'Cifrele și pilonii nu mai corespund lui septembrie 2026.' },
      { id: 'a-likes', cat: 'analiza', type: 'waste', label: 'Clasifică postările după numărul de like-uri',
        effect: 'Like-urile nu spun nimic despre pilon sau ton.' },
      { id: 'a-claude', cat: 'livrare', type: 'harm', label: 'Lasă concluziile finale doar în seama lui Claude',
        effect: 'Concluziile nu sunt validate de cine cunoaște clientul și piața.' },
      { id: 'a-screens', cat: 'date', type: 'waste', manual: true, label: 'Fă captură de ecran la fiecare postare',
        effect: 'Arhivă utilă, dar nu produce nicio cifră. Pas manual.' },
      { id: 'a-translate', cat: 'analiza', type: 'waste', label: 'Traduce postările în engleză',
        effect: 'Nu schimbă nimic în audit.' },
      { id: 'a-average', cat: 'calcul', type: 'harm', label: 'Calculează media de postări pe toate canalele împreună',
        effect: '3,5 postări pe canal ascunde că YouTube are una singură, iar Facebook cinci.' },
      { id: 'a-wait', cat: 'date', type: 'waste', label: 'Mai urmărește competitorul o lună înainte de analiză',
        effect: 'Auditul se amână; datele de care ai nevoie există deja.' },
    ],
    followup: {
      question: 'Pe ce canal se bazează Ciucaș cel mai mult pe promovare plătită, proporțional?',
      options: ['Facebook', 'Instagram', 'TikTok', 'YouTube'],
      correct: 3,
      explain: 'YouTube are o singură postare, și aceea plătită (100%). Facebook și Instagram au 2 din 5, TikTok 1 din 3.',
    },
  },

  {
    id: 'c4-propunere',
    short: 'Propunere',
    title: 'Propunerea pleacă mâine la licitație',
    brief:
      'Propunerea tehnică, scrisă de mai mulți colegi, se depune mâine. Verific-o față de brief înainte să plece. Mai jos e un extras din capitolele 4 și 5.',
    outputTitle: 'Verificarea propunerii',
    data: { kind: 'proposal' },
    blocks: [
      { id: 'p-side', cat: 'date', type: 'core', label: 'Pune propunerea și brief-ul unul lângă altul',
        out: { ok: 'Propunerea și brief-ul sunt deschise împreună.', missing: 'Verifici fără brief: nu ai cu ce compara.' } },
      { id: 'p-reqs', cat: 'analiza', type: 'core', label: 'Extrage din brief cerințele: perioadă, structură, indicatori', needs: ['p-side'],
        out: { ok: 'Cerințele din brief sunt listate: perioada, structura, indicatorii.', order: 'Extragi cerințe fără brief-ul în față.', missing: 'Nu ai lista de cerințe; perioada greșită trece neobservată.' } },
      { id: 'p-lines', cat: 'analiza', type: 'core', label: 'Citește propunerea rând cu rând față de cerințe', needs: ['p-reqs'],
        out: { ok: 'Găsit: perioada „ianuarie 2026 – iulie 2027” nu corespunde brief-ului; contorul „05 of 05” apoi „05 of 06”.', order: 'Citești rând cu rând fără lista de cerințe: nu știi ce cauți.', missing: 'Propunerea nu e citită rând cu rând; contorul de capitole și perioada scapă.' } },
      { id: 'p-math', cat: 'calcul', type: 'core', label: 'Refă fiecare calcul din text', needs: ['p-side'],
        out: { ok: 'Găsit: „13% of visits” nu se potrivește; 100K / 900K înseamnă 11%.', order: 'Refaci calculele fără documente în față.', missing: 'Calculele nu sunt refăcute; 13% rămâne în propunere.' } },
      { id: 'p-list', cat: 'livrare', type: 'core', label: 'Listează neconcordanțele, cu rândul exact, pentru autori', needs: ['p-lines', 'p-math'],
        out: { ok: '3 neconcordanțe, fiecare cu rândul exact, trimise autorilor.', order: 'Lista e făcută înainte de verificarea completă: lipsesc probleme.', missing: 'Autorii nu primesc o listă clară cu ce e de corectat.' } },

      { id: 'p-format', cat: 'analiza', type: 'harm', label: 'Verifică doar cuprinsul și formatarea',
        effect: 'Perioada greșită și procentul greșit trec neobservate.' },
      { id: 'p-spell', cat: 'analiza', type: 'waste', label: 'Rulează corectorul ortografic',
        effect: 'Găsește greșeli de tipar, nu cifre greșite.' },
      { id: 'p-summary', cat: 'date', type: 'harm', label: 'Citește doar rezumatul executiv',
        effect: 'Toate cele 3 probleme sunt în capitolele 4 și 5, nu în rezumat.' },
      { id: 'p-rewrite', cat: 'livrare', type: 'waste', manual: true, label: 'Rescrie propunerea de la zero',
        effect: 'Zile de muncă pentru 3 corecturi. Pas manual.' },
      { id: 'p-silent', cat: 'livrare', type: 'harm', label: 'Corectează direct în document, fără să notezi ce ai schimbat',
        effect: 'Autorii nu află ce era greșit; greșeala se poate repeta în anexe.' },
      { id: 'p-later', cat: 'livrare', type: 'harm', label: 'Depune propunerea și corectează după feedback',
        effect: 'La licitație nu există „după”: punctajul se dă pe ce ai depus.' },
      { id: 'p-lastyear', cat: 'date', type: 'waste', label: 'Compară cu propunerea câștigătoare de anul trecut',
        effect: 'Alt brief, alte cerințe.' },
      { id: 'p-pages', cat: 'calcul', type: 'waste', label: 'Numără paginile propunerii',
        effect: 'Nu găsește nicio neconcordanță.' },
      { id: 'p-plausible', cat: 'calcul', type: 'harm', label: 'Acceptă cifrele care par rezonabile',
        effect: '13% pare rezonabil, dar 100K / 900K înseamnă 11%.' },
      { id: 'p-authors', cat: 'echipa', type: 'waste', label: 'Cere fiecărui autor să-și verifice propriul capitol',
        effect: 'Contorul „05 of 05” / „05 of 06” e între capitole: nimeni nu-l vede din capitolul lui.' },
    ],
    followup: {
      question: 'Propunerea spune că 100K vizite din 900K înseamnă 13%. Cât e corect?',
      options: ['9%', '11%', '13%', '90%'],
      correct: 1,
      explain: '100.000 / 900.000 = 0,111, adică 11%.',
    },
  },

  {
    id: 'c5-mail',
    short: 'Mail',
    title: 'Mailul către client, după o scădere',
    brief:
      'Cifrele pentru ADAMA sunt verificate. Scrie mailul despre 1–15 octombrie și propune ce urmează pentru 16–31 octombrie. Engagementul a scăzut.',
    outputTitle: 'Mailul către ADAMA',
    data: { kind: 'numbers' },
    blocks: [
      { id: 'e-verified', cat: 'date', type: 'core', label: 'Pornește doar de la cifrele verificate',
        out: { ok: 'Mailul pornește de la cifrele verificate: 54.211 reach, 0,07% engagement.', missing: 'Nu e clar de unde vin cifrele din mail.' } },
      { id: 'e-pick', cat: 'analiza', type: 'core', label: 'Alege 3–4 cifre care contează pentru client', needs: ['e-verified'],
        out: { ok: '3 postări, 54.211 reach, aproape 80% din KALIF, engagement 0,07%.', order: 'Alegi cifre înainte să știi care sunt corecte.', missing: 'Clientul nu știe care cifre contează.' } },
      { id: 'e-cause', cat: 'analiza', type: 'core', label: 'Explică scăderea prin cauze: volum și buget', needs: ['e-pick'],
        out: { ok: 'Scăderea e explicată: doar 3 postări, promovarea concentrată pe una singură.', order: 'Explici o scădere înainte să fi ales cifrele care o arată.', missing: 'Scăderea apare fără explicație; clientul va trage singur concluzii.' } },
      { id: 'e-propose', cat: 'livrare', type: 'core', label: 'Formulează o propunere concretă: 5 postări și boost', needs: ['e-cause'],
        out: { ok: 'Propunere pentru 16–31 octombrie: 5 postări și boost pe cele mai relevante.', order: 'Propunerea vine înainte de explicație: nu se vede de ce e nevoie de ea.', missing: 'Mailul se termină fără un pas următor.' } },
      { id: 'e-review', cat: 'echipa', type: 'core', label: 'Echipa revizuiește ciorna înainte de trimitere', needs: ['e-propose'],
        out: { ok: 'Echipa citește ciorna și decide ce pleacă.', order: 'Revizuiești o ciornă care nu e terminată.', missing: 'Mailul pleacă fără să-l fi citit cineva din echipă.' } },

      { id: 'e-all', cat: 'livrare', type: 'waste', label: 'Pune în mail toate cifrele din raport',
        effect: 'Clientul primește un tabel, nu un mesaj; ce contează se pierde.' },
      { id: 'e-hide', cat: 'livrare', type: 'harm', label: 'Nu menționa scăderea engagementului',
        effect: 'Clientul vede scăderea în contul lui și pierde încrederea în raport.' },
      { id: 'e-auto', cat: 'date', type: 'harm', label: 'Folosește cifrele din raportul automat',
        effect: 'În mail apare 2,05%, deși realitatea e 0,07%.' },
      { id: 'e-promise', cat: 'livrare', type: 'harm', label: 'Promite o creștere de 200% luna viitoare',
        effect: 'O promisiune fără bază, pe care nu o poți controla.' },
      { id: 'e-send', cat: 'livrare', type: 'harm', label: 'Trimite mailul direct, fără revizuire',
        effect: 'Ciorna pleacă fără ca echipa să decidă ce se trimite.' },
      { id: 'e-english', cat: 'livrare', type: 'waste', label: 'Scrie mailul în engleză, ca să pară mai profesionist',
        effect: 'Clientul comunică în română.' },
      { id: 'e-attach', cat: 'date', type: 'waste', label: 'Atașează exportul brut de monitorizare',
        effect: 'Include fotbaliști și Adam și Eva; clientul nu are ce face cu el.' },
      { id: 'e-askclient', cat: 'echipa', type: 'waste', label: 'Cere clientului să decidă singur ce urmează',
        effect: 'Fără o propunere, decizia se amână.' },
      { id: 'e-sorry', cat: 'livrare', type: 'waste', label: 'Începe mailul cu scuze pentru rezultate',
        effect: 'Tonul defensiv mută discuția de la soluție la vină.' },
      { id: 'e-emoji', cat: 'livrare', type: 'waste', label: 'Adaugă emoji-uri ca mailul să pară prietenos',
        effect: 'Nu schimbă conținutul; nu se potrivește cu tonul clientului.' },
    ],
    followup: {
      question: 'Care e explicația corectă a scăderii, în mailul către client?',
      options: [
        'Algoritmul Facebook s-a schimbat',
        'Volum mic, 3 postări, și promovare concentrată pe una singură',
        'Conținutul nu a fost suficient de bun',
        'Nu trebuie explicată, doar raportată',
      ],
      correct: 1,
      explain: 'Doar 3 postări, iar KALIF a adus aproape 80% din reach. Cauza e volumul și bugetul.',
    },
  },
]

// Datele afișate pentru fiecare provocare
export const CHALLENGE_DATA = { MENTIONS, COMPETITOR_POSTS, PROPOSAL, RAW_NUMBERS }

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
