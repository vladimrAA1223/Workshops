// Toate datele demo-urilor, local. Nimic nu se încarcă din rețea.

import { EXTRA_DEMOS } from './data-noi'

// Definițiile demo-urilor. Ordinea și numărul vin din PACKS, mai jos.
const DEMO_DEFS = [
  {
    id: 'filtrare',
    manual: 60, // minute, estimare pentru varianta de mână
    nav: 'Filtrare',
    title: 'Filtrarea monitorizării',
    lede: 'Exportul de monitorizare prinde tot ce conține „Adama”: fotbaliști, nume de persoane, chiar Adam și Eva în sârbă.',
    how: [
      'Exportul de monitorizare intră așa cum vine, cu toate potrivirile pe „Adama”.',
      'Claude citește fiecare mențiune în context și decide: despre companie, zgomot sau de verificat, cu motivul scris.',
      'Vizualizările se recalculează doar pe ce e sigur. Cele neclare rămân la echipă.',
    ],
    hook: {
      line: 'Câte din cele 22.215 vizualizări raportate sunt de fapt despre ADAMA? Mai puține decât crezi.',
      sub: 'Merge la fel pentru 12 mențiuni sau pentru 200. Cifra care ajunge la client e cea reală.',
    },
    short: '12 mențiuni brute, separate în reale, zgomot și de verificat.',
    client: 'ADAMA România',
    period: '1–15 octombrie 2026',
    source: 'Export monitorizare',
  },
  {
    id: 'raport',
    manual: 90,
    nav: 'Raport',
    title: 'Raportul care se contrazice',
    lede: 'Raportul automat spune că engagementul a crescut. Cifrele din spatele lui spun altceva.',
    how: [
      'Pornim de la raportul exportat din Socialinsider, cu cifrele lui.',
      'Claude ia datele de bază ale postărilor și recalculează fiecare indicator.',
      'Fiecare cifră greșită apare tăiată, cu valoarea corectă și calculul lângă ea.',
    ],
    hook: {
      line: 'Raportul spune că engagementul a crescut de trei ori. L-ai fi trimis clientului?',
      sub: 'Un raport automat greșit pleacă cu numele agenției pe el. Claude reface calculul din datele brute, nu din rezumat.',
    },
    short: 'Patru cifre-cheie greșite, recalculate din datele brute.',
    client: 'ADAMA România',
    period: '1–15 octombrie 2026',
    source: 'Raport Socialinsider, Facebook',
  },
  {
    id: 'audit',
    manual: 180,
    nav: 'Audit',
    title: 'Auditul competitorului',
    lede: 'Un audit de competitor înseamnă de obicei ore de numărat postări de mână.',
    how: [
      'Postările competitorului intră adunate de pe toate canalele, nesortate.',
      'Claude le grupează pe canal, le numără și clasifică pilonul, tonul și promovarea.',
      'Rezultatul e un tabel de audit pe care echipa îl validează și îl duce mai departe.',
    ],
    hook: {
      line: 'Câte postări pe lună face competitorul, pe fiecare canal? De obicei afli după o după-amiază de numărat.',
      sub: 'Numărătoarea o face Claude. Vouă vă rămâne partea care contează: concluziile.',
    },
    short: 'O grămadă de postări devine un tabel de audit.',
    client: 'Ciucaș, competitor',
    period: 'Septembrie 2026',
    source: 'Postări publice, 4 canale',
  },
  {
    id: 'propunere',
    manual: 120,
    nav: 'Propunere',
    title: 'Propunerea vs brief-ul',
    lede: 'O propunere lungă, scrisă de mai mulți oameni, adună mici neconcordanțe.',
    how: [
      'Propunerea și brief-ul intră împreună.',
      'Claude citește propunerea rând cu rând: perioade, numerotare, calcule.',
      'Fiecare neconcordanță e semnalată cu rândul exact, ca să o corectați pe loc.',
    ],
    hook: {
      line: 'Trei greșeli mici într-o propunere de licitație. Oricare dintre ele poate costa puncte.',
      sub: 'Un al doilea cititor care nu obosește la pagina 40 și compară fiecare cifră cu brief-ul.',
    },
    short: 'Neconcordanțe găsite rând cu rând, cu trimitere la sursă.',
    client: 'Propunere tehnică',
    period: 'Verificare înainte de trimitere',
    source: 'Propunere și brief (ToR)',
  },
  {
    id: 'infografic',
    manual: 45,
    nav: 'Infografic',
    title: 'Infografic editabil',
    lede: 'O imagine generată cu AI e plată: o greșeală de tipar înseamnă să o regenerezi pe toată.',
    how: [
      'Pornim de la un infografic generat ca imagine, cu o greșeală de tipar.',
      'Claude îl reconstruiește ca o componentă: texte, cifre și grafic, separate.',
      'Orice text se corectează direct, fără să regenerezi nimic.',
    ],
    hook: {
      line: 'O literă greșită. Imaginea întreagă, de la capăt.',
      sub: 'Construit ca structură, corectezi cuvântul și atât. După ce rulează, încercați voi.',
    },
    short: 'Din imagine plată în infografic editabil direct.',
    client: 'ADAMA România',
    period: '1–15 octombrie 2026',
    source: 'Cifrele verificate în demo 2',
  },
  {
    id: 'mail',
    manual: 40,
    nav: 'Mail',
    title: 'Mailul către client',
    lede: 'După analiză vine partea delicată: să-i explici clientului cifrele, inclusiv pe cele care au scăzut.',
    how: [
      'Cifrele verificate din demo-urile 1 și 2 intră ca bază.',
      'Claude alege ce contează pentru client și explică scăderea, fără să o ascundă.',
      'Iese o ciornă scurtă, cu propunerea pentru 16–31 octombrie, pe care echipa o editează.',
    ],
    hook: {
      line: 'Cel mai greu nu e calculul. E mailul în care îi spui clientului că a scăzut.',
      sub: 'Claude scrie o ciornă calmă, cu cifrele corecte și o propunere. Echipa decide ce pleacă.',
    },
    short: 'Cifrele verificate devin ciorna de mail pentru client.',
    client: 'ADAMA România',
    period: 'Raport 1–15 oct, propunere 16–31 oct',
    source: 'Cifrele din demo 1 și 2',
  },

  {
    id: 'calendar',
    manual: 120,
    nav: 'Calendar',
    title: 'Brief-ul devine calendar',
    lede: 'Brief-ul de digital e în Drive, concursurile se țin într-un tabel, sărbătorile sunt în calendar. Planul pe decembrie are nevoie de toate trei.',
    how: [
      'Claude caută brief-ul în Drive și extrage cerințele de livrare, nu tot documentul.',
      'Deschide tabelul de concursuri și calendarul lunii, ca să știe ce s-a făcut și ce urmează.',
      'Scrie calendarul în Sheets, cu sursa fiecărei postări, și pregătește mesajul pentru echipă.',
    ],
    hook: {
      line: 'Câte postări cere brief-ul în decembrie: 4 sau 10? Și mai e un concurs de făcut anul ăsta?',
      sub: 'Răspunsurile sunt în trei aplicații diferite. Claude le citește pe toate, voi aprobați calendarul.',
    },
    short: 'Brief, tabel de concursuri și calendar, adunate într-un plan pe decembrie.',
    client: 'Caraiman',
    period: 'Decembrie 2026',
    source: 'Drive, Sheets, Calendar',
  },
  {
    id: 'sedinta',
    manual: 60,
    nav: 'Ședință',
    title: 'Pregătirea ședinței',
    lede: 'Înainte de ședința lunară, informația e împrăștiată: întrebări în mail, cifre în Drive, promisiuni în minuta trecută.',
    how: [
      'Claude găsește ședința în calendar și caută firele de mail cu clientul din ultimele două săptămâni.',
      'Deschide raportul recalculat, monitorizarea filtrată și minuta ședinței trecute.',
      'Scrie o pagină de pregătire: ce întreabă clientul, cifrele de adus și ce am promis.',
    ],
    hook: {
      line: 'Ce i-am promis clientului la ședința trecută? Termenul e chiar azi.',
      sub: 'Claude citește minuta pe care nimeni n-a mai deschis-o și o leagă de mailurile noi.',
    },
    short: 'Mail, calendar și Drive, adunate într-o pagină de pregătire.',
    client: 'ADAMA România',
    period: 'Joi, 22 octombrie, 10:00',
    source: 'Gmail, Calendar, Drive',
  },
  {
    id: 'comentarii',
    manual: 90,
    nav: 'Comentarii',
    title: 'Comentariile din weekend',
    lede: 'Luni dimineață, pagina are zece comentarii noi. Unele sunt întrebări simple, unul e o reclamație, unul nu poate aștepta.',
    how: [
      'Claude citește comentariile noi de pe pagină și ghidul de răspunsuri al clientului.',
      'Le sortează: răspuns propus, mulțumire, de escaladat sau spam, cu motivul scris.',
      'Urgențele ajung în Slack la echipă; răspunsurile rămân ciorne până le aprobați.',
    ],
    hook: {
      line: 'Unul din cele zece comentarii descrie o urgență medicală. L-ați fi găsit primul?',
      sub: 'Claude nu dă sfaturi medicale și nu inventează prețuri. Trimite mai departe ce nu e al lui să decidă.',
    },
    short: 'Zece comentarii sortate, cu ciorne de răspuns și escaladări în Slack.',
    client: 'Medical Park',
    period: 'Weekend, 17–18 octombrie',
    source: 'Facebook, ghid de răspunsuri, Slack',
  },
]

// Ce câștigă echipa din fiecare demo, într-o propoziție.
const GAINS = {
  filtrare: 'Clientul primește cifra reală, nu una umflată de fotbaliști cu același nume.',
  raport: 'Nicio cifră greșită nu mai pleacă cu numele agenției pe ea.',
  audit: 'O după-amiază de numărat postări devine un tabel în câteva secunde.',
  calendar: 'Calendarul lunii respectă brief-ul din prima, cu sursa fiecărei postări.',
  comentarii: 'Ce e urgent ajunge primul la echipă, iar restul are răspunsul gata de aprobat.',
  propunere: 'Greșelile mici din propunere se prind înainte să coste puncte.',
  'brief-ore': 'Strategia pleacă la client verificată față de brief, brandbook și ore.',
  intrebari: 'Clientul primește un mesaj cu două decizii, nu șapte întrebări.',
  mail: 'Mailul greu, cel cu scăderea, are o ciornă calmă în câteva secunde.',
  sedinta: 'Intrați în ședință știind ce întreabă clientul și ce i-ați promis.',
  infografic: 'O literă greșită se corectează direct, fără să refaceți imaginea.',
  sparring: 'Designerul are răspunsul pe loc, iar clientul primește doar întrebările mari.',
}

// Minute, estimare pentru varianta de mână, la demo-urile din data-noi.js
const EXTRA_MANUAL = { 'brief-ore': 120, sparring: 60, intrebari: 45 }

// Pachetele, pe roluri. Ordinea de aici e ordinea din site.
const PACK_DEFS = [
  {
    id: 'social',
    role: 'Social media',
    who: 'Pentru echipa de social media',
    title: 'Mai puțin numărat, mai mult gândit',
    problem:
      'Social media înseamnă multe cifre și multe postări: monitorizări de curățat, rapoarte de verificat, competitori de numărat, calendare și comentarii. Partea mecanică mănâncă ziua.',
    gains: [
      ['Cifre corecte', 'Claude recalculează din datele brute, nu copiază din rezumat.'],
      ['Ore înapoi', 'Numărătoarea și sortarea durează secunde, nu o după-amiază.'],
      ['Voi decideți', 'Ce e neclar sau sensibil ajunge la voi, cu motivul scris.'],
    ],
    demos: ['filtrare', 'raport', 'audit', 'calendar', 'comentarii'],
  },
  {
    id: 'client',
    role: 'Account management',
    who: 'Pentru account manageri și client service',
    title: 'Mai puține runde cu clientul',
    problem:
      'Account managerul ține legătura: verifică ce pleacă la client, adună întrebările, scrie mailurile grele și pregătește ședințele. Informația e împrăștiată în documente, mailuri și minute.',
    gains: [
      ['Verificat înainte să plece', 'Propunerea, strategia și orele, comparate cu brief-ul și brandbook-ul.'],
      ['Un singur mesaj', 'Clientul primește doar deciziile care sunt ale lui, cu opțiuni.'],
      ['Pregătit de ședință', 'Ce întreabă clientul și ce i-ați promis, pe o pagină.'],
    ],
    demos: ['propunere', 'brief-ore', 'intrebari', 'mail', 'sedinta'],
  },
  {
    id: 'design',
    role: 'Design',
    who: 'Pentru designeri',
    title: 'Răspunsul vine pe loc, nu peste două zile',
    problem:
      'Designerul pierde timp pe două lucruri: întrebări mici care așteaptă zile după client și imagini generate care nu se pot corecta fără să le refaci.',
    gains: [
      ['Brandbook-ul răspunde', 'Culoare, font, tagline, cu pagina exactă din manual.'],
      ['Doar ce contează la client', 'Întrebările mari pleacă cu mesajul deja scris.'],
      ['Editabil', 'Corectezi un cuvânt, nu refaci tot vizualul.'],
    ],
    demos: ['infografic', 'sparring'],
  },
]

const BY_ID = Object.fromEntries(
  [...DEMO_DEFS, ...EXTRA_DEMOS.map((d) => ({ ...d, manual: EXTRA_MANUAL[d.id] }))].map((d) => [d.id, d]),
)

// Toate demo-urile, în ordinea pachetelor, numerotate continuu: 01, 02, …
export const DEMOS = PACK_DEFS.flatMap((p) => p.demos.map((id) => ({ ...BY_ID[id], pack: p.id, gain: GAINS[id] }))).map(
  (d, i) => ({ ...d, n: String(i + 1).padStart(2, '0') }),
)

export const PACKS = PACK_DEFS.map((p, i) => ({
  ...p,
  n: i + 1,
  items: DEMOS.filter((d) => d.pack === p.id),
}))

export const packOf = (id) => PACKS.find((p) => p.id === id || p.demos.includes(id))

/* ───────────── Demo 1: Filtrarea monitorizării ───────────── */

// decision: keep = despre ADAMA, check = neclar / de verificat, drop = zgomot
export const MENTIONS = [
  { id: 1, date: '14.10', source: 'ADAMA Instagram + Facebook', title: 'Reel Trinity, cereale de toamnă', decision: 'keep', reason: 'Postare proprie' },
  { id: 2, date: '14.10', source: 'Cotidianul Agricol', title: 'Sultan 50 SC, erbicid', decision: 'keep', reason: 'Produs ADAMA' },
  { id: 3, date: '13.10', source: 'Fanatik', title: '„Adama Traoré l-a aruncat ca pe un sac de cartofi”', decision: 'drop', reason: 'Fotbalist, nu compania' },
  { id: 4, date: '12.10', source: 'helloromania.uk', title: '„ADAMA oferă soluții împotriva insectelor”', decision: 'keep', reason: 'Despre ADAMA' },
  { id: 5, date: '12.10', source: 'AgroIntel', title: 'Fermier ucrainean, prețul florii-soarelui', decision: 'check', reason: 'Context agricol, legătura cu ADAMA neclară' },
  { id: 6, date: '12.10', source: 'ADAMA Facebook + Instagram', title: 'KALIF, rapiță', decision: 'keep', reason: 'Postare proprie' },
  { id: 7, date: '09.10', source: 'ADAMA Facebook + Instagram', title: 'Reel „Ai investit prea mult ca să riști acum”', decision: 'keep', reason: 'Postare proprie' },
  { id: 8, date: '07.10', source: 'dobrogeaonline + ziuaconstanta', title: 'Terenuri scoase la vânzare de executor', decision: 'check', reason: 'De verificat dacă ADAMA e creditorul' },
  { id: 9, date: '07.10', source: 'Ziarul Financiar', title: 'Agrotex Satu Mare revine pe profit', decision: 'check', reason: 'De verificat legătura cu ADAMA' },
  { id: 10, date: '07.10', source: 'Pardoseala.piatra', title: 'Urmăritori noi, printre ei „Adama Traore”', decision: 'drop', reason: 'Nume de persoană' },
  { id: 11, date: '06.10', source: 'Prosport', title: 'Fotbalist de la Dinamo', decision: 'drop', reason: 'Fotbal' },
  { id: 12, date: '04.10', source: 'Știrile Kanal D', title: '„pozovi na raport Adama i Evu”', decision: 'drop', reason: 'Adam și Eva, în sârbă' },
]

export const MONITORING = {
  total: 22215,
  sure: { views: 7946, pct: 36 },
  noise: { views: 6371, pct: 29 },
  unclear: { views: 7898, pct: 36 },
}

/* ───────────── Demo 2: Raportul care se contrazice ───────────── */

export const REPORT_CLAIMS = [
  { key: 'er', label: 'Engagement rate (by reach)', value: '2,05%', note: 'în creștere de la 0,65%', trend: 'up' },
  { key: 'top', label: 'Cea mai văzută postare', value: '0', unit: 'reach', post: 'KALIF' },
  { key: 'views', label: 'Total vizualizări', value: '0' },
  { key: 'followers', label: 'Creștere urmăritori', value: '+5', trend: 'up' },
]

export const CORRECTIONS = [
  { label: 'Engagement rate', wrong: '2,05%', right: '0,07%', note: 'Engagement real: 36 / 54.211 = 0,07%. A scăzut, nu a crescut.' },
  { label: 'Cea mai văzută postare, KALIF', wrong: '0 reach', right: '41.676 reach', note: 'KALIF a avut 41.676 reach, nu 0.' },
  { label: 'Total vizualizări', wrong: '0', right: '14.663', note: 'Vizualizări reale: 14.663, nu 0.' },
  { label: 'Creștere urmăritori', wrong: '+5', right: '−5', note: 'Urmăritori: −5, nu +5.' },
]

/* ───────────── Demo 3: Auditul competitorului ───────────── */
// Eșantion ilustrativ de postări pentru demo. Tabelul se calculează din ele.

export const COMPETITOR_POSTS = [
  { platform: 'Facebook', date: '02.09', type: 'Foto', caption: 'Weekend la munte? Ciucaș vine cu tine.', pillar: 'Munte și natură', paid: false },
  { platform: 'Instagram', date: '03.09', type: 'Reel', caption: 'Răsărit pe creastă, cu prietenii.', pillar: 'Prietenie', paid: false },
  { platform: 'TikTok', date: '05.09', type: 'Video', caption: 'POV: ai ajuns primul la cabană.', pillar: 'Umor', paid: false },
  { platform: 'Facebook', date: '08.09', type: 'Video', caption: 'Concurs: câștigă o excursie la cabană.', pillar: 'Concursuri', paid: true },
  { platform: 'Instagram', date: '10.09', type: 'Carusel', caption: 'Ce pui în rucsac pentru o tură de o zi.', pillar: 'Munte și natură', paid: false },
  { platform: 'YouTube', date: '12.09', type: 'Video', caption: 'Film de brand: muntele e mai aproape.', pillar: 'Brand', paid: true },
  { platform: 'Instagram', date: '14.09', type: 'Reel', caption: 'Ediția de toamnă, în 10 secunde.', pillar: 'Produs', paid: true },
  { platform: 'Facebook', date: '15.09', type: 'Carusel', caption: '5 trasee de toamnă în Carpați.', pillar: 'Munte și natură', paid: false },
  { platform: 'TikTok', date: '17.09', type: 'Video', caption: 'Ce spui când cineva zice „mai e puțin”.', pillar: 'Umor', paid: false },
  { platform: 'Instagram', date: '21.09', type: 'Foto', caption: 'Seara la cabană.', pillar: 'Prietenie', paid: false },
  { platform: 'Facebook', date: '22.09', type: 'Foto', caption: 'Ediția limitată de toamnă e la raft.', pillar: 'Produs', paid: true },
  { platform: 'TikTok', date: '25.09', type: 'Video', caption: 'Ediția de toamnă, unboxing.', pillar: 'Produs', paid: true },
  { platform: 'Instagram', date: '27.09', type: 'Reel', caption: 'Concurs: excursie la cabană, pentru doi.', pillar: 'Concursuri', paid: true },
  { platform: 'Facebook', date: '29.09', type: 'Foto', caption: 'Câștigătorii concursului din septembrie.', pillar: 'Concursuri', paid: false },
]

export const CHANNEL_PROFILE = [
  { platform: 'Facebook', role: 'Comunitate și promoții', tone: 'Cald, informativ' },
  { platform: 'Instagram', role: 'Imagine și stil de viață', tone: 'Aspirațional, relaxat' },
  { platform: 'TikTok', role: 'Divertisment și reach', tone: 'Ironic, colocvial' },
  { platform: 'YouTube', role: 'Film de brand', tone: 'Cinematic' },
]

/* ───────────── Demo 4: Propunerea vs brief-ul ───────────── */

export const PROPOSAL = [
  { n: 1, text: 'Chapter 04 of 05', kind: 'chapter' },
  { n: 2, text: 'Campaign architecture', kind: 'heading' },
  { n: 3, text: 'The campaign runs in three waves, each anchored by a flagship piece of content and supported by paid social and search.' },
  { n: 4, text: 'Campaign period: January 2026 – July 2027.', flag: 1 },
  { n: 5, text: 'Wave 1 builds awareness, Wave 2 drives consideration and Wave 3 converts traffic to the campaign website.' },
  { n: 6, text: 'Chapter 05 of 05', kind: 'chapter', flag: 2 },
  { n: 7, text: 'Media plan and KPIs', kind: 'heading' },
  { n: 8, text: 'Paid media is weighted towards Meta and YouTube, with search capturing the intent generated by the flagship content.' },
  { n: 9, text: 'Website target: 900K visits over the campaign period.' },
  { n: 10, text: 'Paid social is expected to deliver 100K visits, or 13% of visits.', flag: 3 },
  { n: 11, text: 'Reporting is monthly, with a full evaluation at the end of the campaign.' },
  { n: 12, text: 'Chapter 05 of 06', kind: 'chapter', flag: 2 },
  { n: 13, text: 'Media plan and KPIs (continued)', kind: 'heading' },
  { n: 14, text: 'Each wave is reviewed against its KPIs before the next one is released.' },
]

export const FLAGS = [
  { id: 1, title: 'Datele campaniei', quote: '„ianuarie 2026 – iulie 2027”', verdict: 'Nu corespunde brief-ului.', lines: [4] },
  { id: 2, title: 'Contor capitole', quote: '„05 of 05”, apoi „05 of 06”', verdict: 'Același capitol apare cu două totaluri diferite.', lines: [6, 12] },
  { id: 3, title: 'Procent de vizite', quote: '„13% of visits”', verdict: 'Nu se potrivește cu 100K / 900K, care înseamnă 11%.', lines: [10] },
]

/* ───────────── Demo 5: Infografic editabil ───────────── */

export const INFOGRAPHIC = {
  title: 'ADAMA România pe Facebook',
  period: '1–15 octombrie 2026',
  stats: [
    { value: '3', label: 'postări publicate' },
    { value: '54.211', label: 'persoane atinse' },
    { value: '14.663', label: 'vizualzări', typo: true, fix: 'vizualizări' },
    { value: '0,07%', label: 'rată de engagement' },
  ],
  highlight: { label: 'KALIF aduce aproape 80% din reach', part: 41676, total: 54211 },
  source: 'Sursa: date Facebook, recalculate',
}

/* ───────────── Demo 6: Mailul către client ───────────── */

export const RAW_NUMBERS = [
  { group: 'Din monitorizare, demo 1', items: [
    { k: 'Vizualizări raportate', v: '22.215' },
    { k: 'Sigur despre ADAMA', v: '7.946 (36%)' },
    { k: 'Postări proprii', v: 'Trinity, KALIF, reel' },
  ] },
  { group: 'Din raportul recalculat, demo 2', items: [
    { k: 'Reach total', v: '54.211' },
    { k: 'Reach KALIF', v: '41.676' },
    { k: 'Interacțiuni', v: '36 (0,07%)' },
    { k: 'Vizualizări', v: '14.663' },
    { k: 'Urmăritori', v: '−5' },
  ] },
]

export const EMAIL = {
  to: 'ADAMA România, echipa de marketing',
  subject: 'Facebook, 1–15 octombrie: rezultate și propunerea pentru 16–31 octombrie',
  paragraphs: [
    'Bună ziua,',
    'vă trimitem pe scurt cum a mers pagina de Facebook în prima jumătate a lunii. Am publicat 3 postări: Trinity pentru cerealele de toamnă, KALIF pentru rapiță și reel-ul „Ai investit prea mult ca să riști acum”.',
    'Împreună au ajuns la 54.211 de persoane. Aproape 80% din acoperire vine dintr-o singură postare, KALIF, cu 41.676 de persoane atinse.',
    'Interacțiunile au scăzut față de perioada anterioară: 36 la 54.211 de persoane atinse, adică 0,07%. Scăderea vine în principal din volum și buget: doar trei postări în două săptămâni, cu promovarea concentrată pe una singură.',
    'Pentru 16–31 octombrie propunem 5 postări și boost pe cele mai relevante dintre ele, ca acoperirea să nu mai depindă de o singură postare. Dacă direcția vi se potrivește, revenim cu calendarul și bugetul.',
    'Cu stimă,\nEchipa de social media',
  ],
}

/* ───────────── Demo A: Brief-ul devine calendar ───────────── */
// Cerințele vin din „Romania_Caraiman - Digital brief”. Tabelul de concursuri e ilustrativ.

export const BRIEF_SOURCES = [
  { app: 'drive', from: 'Digital brief, p. 9', text: 'Off season: 4 postări pe lună' },
  { app: 'drive', from: 'Digital brief, p. 9', text: 'On season, în campania NTP: 8–10 postări pe lună' },
  { app: 'drive', from: 'Digital brief, p. 9', text: '4 concursuri cu premii pe an, pe Facebook' },
  { app: 'drive', from: 'Brand calendar, p. 3', text: 'Decembrie: X-Mas Equity, pe TV și digital' },
  { app: 'drive', from: 'Poziționare, p. 11', text: 'Pauza binemeritată, ca o cabană în drum de munte' },
  { app: 'drive', from: 'Digital brief, p. 3', text: 'Același mesaj și look & feel pe toate touchpoint-urile' },
  { app: 'sheets', from: 'Tracker concursuri 2026', text: '3 din 4 făcute: martie, iunie, august' },
  { app: 'calendar', from: 'Calendar, decembrie', text: '1 Decembrie, Ziua Națională · 25 Decembrie, Crăciunul' },
]

export const CALENDAR_PLAN = [
  { date: '01.12', day: 'Ma', format: 'Foto', title: 'O pauză binemeritată, de 1 Decembrie', why: 'Moment cheie', src: 'Calendar' },
  { date: '04.12', day: 'Vi', format: 'Concurs', title: 'Câștigă un weekend la cabană, pentru patru', why: 'Concursul 4 din 4', src: 'Tracker' },
  { date: '11.12', day: 'Vi', format: 'Reel', title: 'Drumul spre casă, cu o oprire la cabană', why: 'X-Mas Equity', src: 'Brand calendar' },
  { date: '18.12', day: 'Vi', format: 'Carusel', title: '5 cabane unde îți tragi sufletul de sărbători', why: 'Poziționare', src: 'Brief p. 11' },
]

export const CALENDAR_CHECKS = [
  { ok: true, text: '4 postări, cât cere brief-ul pentru off season' },
  { ok: true, text: 'Concursul 4 din 4 intră în decembrie' },
  { ok: true, text: 'Reel-ul preia mesajul X-Mas din TV' },
  { ok: true, text: 'Mențiunea 18+ și consum responsabil, pe fiecare postare' },
  { ok: false, text: 'De decis: anunțul câștigătorilor, pe 14.12, ar fi a 5-a postare' },
]

/* ───────────── Demo B: Pregătirea ședinței ───────────── */
// Mailurile și minuta sunt ilustrative; cifrele sunt cele din demo-urile 1 și 2.

export const MEETING_SOURCES = [
  { app: 'calendar', from: 'Joi 22.10, 10:00', text: 'Review lunar ADAMA, 45 min, 4 participanți' },
  { app: 'gmail', from: '16.10, marketing ADAMA', text: '„De ce a scăzut engagementul față de septembrie?”' },
  { app: 'gmail', from: '17.10, marketing ADAMA', text: '„Ne puteți propune o idee pentru lansarea de primăvară?”' },
  { app: 'gmail', from: '19.10, intern', text: 'Bugetul de boost pe noiembrie nu e aprobat încă' },
  { app: 'drive', from: 'Raport recalculat, 1–15 oct', text: 'Engagement 0,07%, reach 54.211' },
  { app: 'drive', from: 'Monitorizare filtrată', text: '7.946 vizualizări sigur despre ADAMA' },
  { app: 'drive', from: 'Ciornă mail, 16–31 oct', text: 'Propunere: 5 postări și boost · netrimisă' },
  { app: 'drive', from: 'Minuta ședinței, 24.09', text: 'Agenția trimite calendarul pe noiembrie până pe 20.10' },
]

export const MEETING_PREP = {
  title: 'Review lunar ADAMA',
  when: 'Joi, 22 octombrie, 10:00 · 45 min',
  asks: [
    { q: 'De ce a scăzut engagementul?', a: '0,07% pe reach. Trei postări, cu boost doar pe KALIF. Explicația e deja în ciorna de mail.', src: 'Gmail, 16.10' },
    { q: 'O idee pentru lansarea de primăvară', a: 'Nu e pregătită. Propunem să revenim cu ea la ședința din noiembrie.', src: 'Gmail, 17.10' },
  ],
  numbers: [
    { v: '54.211', k: 'reach' },
    { v: '0,07%', k: 'engagement' },
    { v: '41.676', k: 'reach KALIF' },
    { v: '7.946', k: 'vizualizări sigure' },
  ],
  warnings: [
    { title: 'Calendarul pe noiembrie e promis pentru azi', note: 'Din minuta din 24.09. Trimiteți-l înainte de ședință.', src: 'Drive, minuta' },
    { title: 'Bugetul de boost pe noiembrie nu e aprobat', note: 'Nu îl promitem joi.', src: 'Gmail, intern' },
    { title: 'Propunerea pentru 16–31 oct n-a plecat', note: 'Clientul nu a văzut-o încă. Poate pleca azi, împreună cu calendarul.', src: 'Drive, ciornă' },
  ],
  agenda: [
    ['Rezultatele din 1–15 octombrie', 10],
    ['De ce a scăzut engagementul', 10],
    ['Propunerea pentru 16–31 octombrie', 15],
    ['Calendarul pe noiembrie, pașii următori', 10],
  ],
}

/* ───────────── Demo C: Comentariile din weekend ───────────── */
// Comentarii și ghid de răspunsuri ilustrative. Răspunsurile trimit la site, nu inventează prețuri sau detalii.

// decision: reply = răspuns propus, thanks = mulțumire, escalate = la echipă, hide = spam
export const COMMENTS = [
  { id: 1, who: 'M. P.', when: 'Sâm 09:12', text: 'Cât costă un RMN la genunchi?', decision: 'reply',
    reason: 'Prețul nu e în ghid: nu îl inventez', reply: 'Bună ziua! Tarifele actualizate sunt pe site, la RMN. Colegii de la programări vă confirmă și disponibilitatea.' },
  { id: 2, who: 'D. C.', when: 'Sâm 13:47', text: 'Am așteptat două ore la urgențe. Inadmisibil.', decision: 'escalate', route: '#relatii-pacienti',
    reason: 'Reclamație: o preia echipa de relații cu pacienții', reply: 'Ne pare rău pentru așteptare. V-am scris în privat, ca să aflăm detaliile.' },
  { id: 3, who: 'A. R.', when: 'Sâm 16:05', text: 'Mulțumesc echipei de la ortopedie, m-au pus pe picioare!', decision: 'thanks',
    reason: 'Mesaj pozitiv', reply: 'Vă mulțumim! Transmitem mesajul echipei de ortopedie.' },
  { id: 4, who: 'I. S.', when: 'Sâm 21:40', text: 'Am dureri în piept de ieri seară, ce pot să iau?', decision: 'escalate', urgent: true, route: '#relatii-pacienti',
    reason: 'Simptom acut: fără sfat medical, direct la echipă', reply: 'Vă rugăm să sunați acum la 112 sau să mergeți la cea mai apropiată unitate de urgență. Un coleg vă scrie în privat.' },
  { id: 5, who: 'L. T.', when: 'Dum 08:30', text: 'Faceți programări și sâmbăta?', decision: 'reply',
    reason: 'Răspuns din ghid: program', reply: 'Da, și sâmbăta. Intervalul orar și programarea online sunt pe site.' },
  { id: 6, who: 'Premii Rapide', when: 'Dum 10:02', text: 'CÂȘTIGĂ 5.000 LEI!!! intră pe bit.ly/premiu-azi', decision: 'hide',
    reason: 'Link suspect, fără legătură cu pagina' },
  { id: 7, who: 'G. N.', when: 'Dum 11:18', text: 'Acceptați decontare prin casa de asigurări?', decision: 'reply',
    reason: 'Răspuns din ghid: decontare', reply: 'Pentru o parte din servicii, da. Lista e pe site, la secțiunea Asigurări.' },
  { id: 8, who: 'E. V.', when: 'Dum 14:55', text: 'Sora mea a fost operată la voi luna trecută. Totul a fost impecabil.', decision: 'thanks',
    reason: 'Mesaj pozitiv', reply: 'Mulțumim pentru încredere și multă sănătate surorii dumneavoastră!' },
  { id: 9, who: 'R. B.', when: 'Dum 18:21', text: 'Niște incompetenți, toți.', decision: 'escalate', route: '#social-medicalpark',
    reason: 'Negativ, fără detalii: echipa decide dacă răspundem' },
  { id: 10, who: 'S. O.', when: 'Dum 20:09', text: 'Unde se parchează la clinica nouă?', decision: 'reply',
    reason: 'Răspuns din ghid: acces', reply: 'Există parcare pentru pacienți. Indicațiile de acces sunt pe pagina clinicii.' },
]

export const SLACK_ALERT = {
  channel: '#relatii-pacienti',
  text: 'Urgent: comentariu de sâmbătă, 21:40, cu dureri în piept. Am pregătit un răspuns care trimite la 112. Îl publicați voi, după ce îl verificați.',
}
