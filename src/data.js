// Toate datele demo-urilor, local. Nimic nu se încarcă din rețea.

export const DEMOS = [
  {
    id: 'filtrare',
    nav: 'Filtrare',
    n: '01',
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
    nav: 'Raport',
    n: '02',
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
    nav: 'Audit',
    n: '03',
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
    nav: 'Propunere',
    n: '04',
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
    nav: 'Infografic',
    n: '05',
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
    nav: 'Mail',
    n: '06',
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
]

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
