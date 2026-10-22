// Toate datele demo-urilor, local. Nimic nu se încarcă din rețea.

import { EXTRA_DEMOS } from './data-noi'

// Definițiile demo-urilor. Ordinea și numărul vin din PACKS, mai jos.
const DEMO_DEFS = [
  {
    id: 'filtrare',
    manual: 90, // minute, estimare pentru varianta de mână
    nav: 'Listening',
    title: 'Monitorizare și listening',
    lede: 'Exportul de monitorizare prinde tot ce conține „Adama”: fotbaliști, nume de persoane, chiar Adam și Eva în sârbă. Iar clientul vrea să știe și ce spun oamenii.',
    how: [
      'Exportul de monitorizare intră așa cum vine, împreună cu comentariile de la postările proprii.',
      'Claude citește fiecare mențiune în context și decide: despre companie, zgomot sau de verificat, cu motivul scris.',
      'Răspunde la întrebările de listening: ce mențiuni contează, la ce comentarii trebuie răspuns și ce problemă se repetă.',
    ],
    hook: {
      line: 'Câte din cele 22.215 vizualizări sunt despre ADAMA? Și ce problemă apare iar și iar în comentarii?',
      sub: 'Cifra corectă pentru client, plus semnalele pe care altfel le găsești doar citind tot.',
    },
    short: 'Mențiuni filtrate, comentarii de răspuns și problema recurentă.',
    client: 'ADAMA România',
    period: '1–15 octombrie 2026',
    source: 'Export monitorizare, comentarii Facebook',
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
      'Rezultatul e un tabel de audit și o privire de ansamblu: ce face bine competitorul și ce înseamnă asta pentru Caraiman.',
    ],
    hook: {
      line: 'Câte postări pe lună face competitorul, pe fiecare canal? De obicei afli după o după-amiază de numărat.',
      sub: 'Numărătoarea o face Claude. Vouă vă rămâne partea care contează: concluziile.',
    },
    short: 'O grămadă de postări devine un tabel de audit și un competitor overview.',
    client: 'Ciucaș, competitor',
    period: 'Septembrie 2026',
    source: 'Postări publice, 4 canale',
  },
  {
    id: 'propunere',
    manual: 300,
    nav: 'Propunere',
    title: 'Propunerea vs ToR',
    lede: 'O propunere de licitație de 56 de slide-uri, scrisă de mai mulți oameni. Întrebarea nu e doar dacă are greșeli, ci dacă răspunde la tot ce punctează evaluatorul.',
    how: [
      'Propunerea tehnică și ToR-ul intră întregi, împreună.',
      'Claude ia fiecare criteriu de evaluare și fiecare cerință obligatorie din ToR și caută dovada în propunere, cu slide-ul.',
      'Iese o fișă: ce punctează, ce lipsește, ce e riscant, ce e de corectat și ce faceți până la depunere.',
    ],
    hook: {
      line: 'Propunerea arată foarte bine. Dar punctează la toate criteriile din ToR?',
      sub: 'Două criterii nu au nicio dovadă în propunere. Le găsește Claude acum, nu evaluatorul după depunere.',
    },
    short: 'Propunerea, verificată criteriu cu criteriu față de ToR, cu planul până la depunere.',
    client: 'UNICEF, licitație SBC',
    period: 'Înainte de depunere',
    source: 'Propunere tehnică (56 slide-uri), ToR Annex B',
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
    id: 'vizual',
    manual: 30,
    nav: 'Vizual live',
    title: 'Vizualul, verificat live',
    lede: 'Designerul a terminat vizualul. Înainte să plece la client, ar trebui verificat față de brandbook: culori, logo, tagline, fonturi, limbă. De obicei, verificarea o face clientul, la prima rundă de feedback.',
    how: [
      'Faceți o poză vizualului, chiar acum, cu telefonul, sau alegeți fișierul.',
      'Claude îl compară cu brief-ul și brandbook-ul Caraiman, regulă cu regulă, cu pagina pentru fiecare.',
      'Iese verdictul: ce e în regulă, ce corectează designerul și ce întrebare merge la client.',
    ],
    hook: {
      line: 'Nu e o simulare. Arătați-i lui Claude un vizual și vedeți ce găsește.',
      sub: 'Verificarea rulează live, pe regulile reale din brandbook-ul Caraiman. Clientul primește vizualul deja corect.',
    },
    short: 'O poză făcută pe loc, verificată de Claude față de brief și brandbook.',
    client: 'Caraiman',
    period: 'Live, în sală',
    source: 'Brief și brandbook Caraiman',
  },
  {
    id: 'contract',
    manual: 240,
    nav: 'Contract',
    title: 'Sănătatea contractului',
    lede: 'De obicei afli că un contract pierde bani la final de an, când e prea târziu. Livrările, orele, cererile din mail și KPI-urile sunt în patru locuri diferite.',
    how: [
      'Claude citește contractul, timesheet-ul, trackerul de livrări, KPI-urile din Socialinsider și cererile din mail.',
      'Compară ce s-a promis cu ce s-a livrat și cu cât s-a lucrat, pe zece luni.',
      'Iese o fișă de sănătate: ce e în regulă, unde pierde agenția bani și ce discutați cu clientul.',
    ],
    hook: {
      line: 'Câți bani lasă agenția pe masă în contractul ăsta?',
      sub: 'Ore lucrate peste contract, cereri venite pe mail, un livrabil uitat. Fiecare mic, împreună cât un salariu.',
    },
    short: 'Zece luni de contract: livrări, ore, bani și KPI, pe o singură fișă.',
    client: 'Caraiman',
    period: 'Ianuarie–octombrie 2026',
    source: 'Contract, timesheet, Socialinsider, Gmail',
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
    title: 'Community management, cu Claude',
    lede: 'Weekend, zece comentarii noi pe pagină. Fără cineva de serviciu, primesc răspuns luni. Unul dintre ele nu poate aștepta până luni.',
    how: [
      'Claude citește comentariile noi și ghidul de răspunsuri al clientului, cu regulile lui.',
      'Răspunde direct la întrebările din ghid și la mulțumiri. La urgențe răspunde imediat cu 112 și anunță echipa.',
      'Reclamațiile primesc o ciornă pe care o aprobați voi; spamul e ascuns.',
    ],
    hook: {
      line: 'Comentariile de sâmbătă primesc răspuns sâmbătă, nu luni dimineață.',
      sub: 'Claude răspunde după regulile clientului, nu dă sfaturi medicale și nu inventează prețuri. Ce e sensibil ajunge la oameni.',
    },
    short: 'Zece comentarii: Claude răspunde la rutină, urgențele și reclamațiile ajung la echipă.',
    client: 'Medical Park',
    period: 'Weekend, 17–18 octombrie',
    source: 'Facebook, ghid de răspunsuri, Slack',
  },
]

// Ce câștigă echipa din fiecare demo, într-o propoziție.
const GAINS = {
  filtrare: 'Cifra reală pentru client, comentariile la care trebuie răspuns și problema care se repetă.',
  raport: 'Nicio cifră greșită nu mai pleacă cu numele agenției pe ea.',
  audit: 'O după-amiază de numărat postări devine un tabel și un competitor overview, în câteva secunde.',
  calendar: 'Calendarul lunii respectă brief-ul din prima, cu sursa fiecărei postări.',
  comentarii: 'Comentariile primesc răspuns și în weekend, iar ce e sensibil ajunge la oameni.',
  propunere: 'Știți ce punctează și ce lipsește din propunere înainte de depunere, nu după evaluare.',
  contract: 'Vedeți unde pierde agenția bani înainte de reînnoire, nu după.',
  intrebari: 'Clientul primește un mesaj cu două decizii, nu șapte întrebări.',
  mail: 'Mailul greu, cel cu scăderea, are o ciornă calmă în câteva secunde.',
  sedinta: 'Intrați în ședință știind ce întreabă clientul și ce i-ați promis.',
  infografic: 'O literă greșită se corectează direct, fără să refaceți imaginea.',
  vizual: 'Vizualul ajunge la client deja verificat față de brandbook, nu după o rundă de feedback.',
}

// Minute, estimare pentru varianta de mână, la demo-urile din data-noi.js
const EXTRA_MANUAL = { intrebari: 45 }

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
      ['Contractul sub control', 'Livrări, ore și bani, văzute pe tot anul, nu la final.'],
      ['Un singur mesaj', 'Clientul primește doar deciziile care sunt ale lui, cu opțiuni.'],
      ['Pregătit de ședință', 'Ce întreabă clientul și ce i-ați promis, pe o pagină.'],
    ],
    demos: ['propunere', 'contract', 'intrebari', 'mail', 'sedinta'],
  },
  {
    id: 'design',
    role: 'Design',
    who: 'Pentru designeri',
    title: 'Răspunsul vine pe loc, nu peste două zile',
    problem:
      'Designerul pierde timp pe două lucruri: runde de feedback pentru greșeli de brand pe care le putea prinde singur și imagini generate care nu se pot corecta fără să le refaci.',
    gains: [
      ['Verificat pe loc', 'Claude se uită la vizual și spune ce nu respectă brandbook-ul, cu pagina.'],
      ['Doar ce contează la client', 'Întrebările mari pleacă cu mesajul deja scris.'],
      ['Editabil', 'Corectezi un cuvânt, nu refaci tot vizualul.'],
    ],
    demos: ['infografic', 'vizual'],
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

/* ───────────── Conectorii și unde se aplică ───────────── */
// kind: conector = se leagă direct din Claude; export = fișierul exportat intră în proiect; integrare = se configurează o dată

export const CONNECTOR_KINDS = {
  conector: { label: 'Conector', note: 'Se leagă direct din Claude, o dată, cu contul vostru.' },
  export: { label: 'Prin export', note: 'Exportul obișnuit (CSV, PDF) intră în proiect.' },
  integrare: { label: 'Integrare', note: 'Se configurează o dată, împreună cu un FDE.' },
}

export const CONNECTORS = [
  { app: 'drive', name: 'Google Drive', kind: 'conector', does: 'Caută și citește brief-uri, contracte, rapoarte și brandbook-uri. Scrie în Docs și Sheets.', teams: ['social', 'client', 'design'], demos: ['calendar', 'propunere', 'contract', 'sedinta'] },
  { app: 'gmail', name: 'Gmail', kind: 'conector', does: 'Citește firele cu clientul, găsește cererile din afara contractului, lasă ciorne. Nu trimite singur.', teams: ['client'], demos: ['contract', 'mail', 'sedinta'] },
  { app: 'calendar', name: 'Google Calendar', kind: 'conector', does: 'Găsește ședințele și zilele importante, atașează pregătirea la invitație.', teams: ['client', 'social'], demos: ['calendar', 'sedinta'] },
  { app: 'slack', name: 'Slack', kind: 'conector', does: 'Citește discuțiile echipei și trimite mesaje în canale, de exemplu când e ceva urgent.', teams: ['social', 'client'], demos: ['calendar', 'comentarii'] },
  { app: 'figma', name: 'Figma', kind: 'conector', does: 'Citește machetele și le compară cu brandbook-ul înainte să plece la client.', teams: ['design'], demos: ['vizual'] },
  { app: 'socialinsider', name: 'Socialinsider', kind: 'export', does: 'Datele pe postare intră din export; Claude recalculează ER, reach și likability din datele brute.', teams: ['social', 'client'], demos: ['raport', 'contract'] },
  { app: 'monitor', name: 'Monitorizare media', kind: 'export', does: 'Exportul de mențiuni intră așa cum vine; Claude separă zgomotul și găsește temele recurente.', teams: ['social'], demos: ['filtrare'] },
  { app: 'facebook', name: 'Facebook și Instagram', kind: 'integrare', does: 'Citește comentariile și publică răspunsurile de rutină, după regulile clientului.', teams: ['social'], demos: ['comentarii', 'audit'] },
]

/* ───────────── Pasul următor: un proiect Claude per client ───────────── */

export const NEXT_STEP = {
  how: [
    ['Proiectul știe tot', 'Brief-ul, brandbook-ul, contractul, rapoartele și jurnalul de decizii, încărcate o singură dată.'],
    ['Conectorii aduc restul', 'Drive, Gmail, Calendar și Slack, la zi, fără copy-paste.'],
    ['Toată echipa lucrează în el', 'Social media, account, design și strategie întreabă același proiect, cu același context.'],
  ],
  project: {
    name: 'ADAMA România',
    role: 'Feedback partner pentru client',
    files: ['Brief digital 2026', 'Contract și KPI', 'Brandbook ADAMA', 'Rapoarte Socialinsider', 'Exporturi de monitorizare', 'Ghid de răspunsuri', 'Jurnal de decizii'],
    connectors: ['drive', 'gmail', 'calendar', 'slack'],
    teams: [
      ['Social media', 'Ce comentarii de săptămâna asta cer răspuns?'],
      ['Account management', 'Ce i-am promis clientului la ultima ședință?'],
      ['Design', 'Vizualul ăsta respectă brandbook-ul?'],
      ['Strategie', 'Ce a mers cel mai bine în Q3 și de ce?'],
    ],
    partner: 'Înainte să plece ceva la client, proiectul îl citește cu ochii lui: brief-ul, KPI-urile, tonul și ce a cerut data trecută.',
  },
  plan: [
    ['Săptămâna 1', 'Proiectul ADAMA, cu toate documentele și conectorii, pentru toate departamentele.'],
    ['Săptămâna 2', 'Fiecare departament, pe sarcinile lui reale, cu un FDE alături.'],
    ['Luna 1', 'Primul raport verificat, prima ședință pregătită, primul contract văzut pe tot anul.'],
    ['După', 'Același proiect pentru Caraiman și Medical Park.'],
  ],
}

/* ───────────── Proiectele Claude: master și per client ───────────── */
// Fapte verificate în octombrie 2026 (support.claude.com): partajarea cere Team sau Enterprise, cu „Can use” și „Can edit”;
// contextul nu trece dintr-o conversație în alta decât prin cunoștințele proiectului; proiectele nu moștenesc unul de la altul.

export const PROJECTS_GUIDE = {
  what: [
    ['Cunoștințe', 'Documentele încărcate o dată: brief, brandbook, contract, rapoarte. Claude le folosește în fiecare conversație din proiect.'],
    ['Instrucțiuni', 'Cum lucrează Claude în proiectul acela: ton, reguli, ce verifică mereu, ce nu face niciodată.'],
    ['Conversații', 'Fiecare sarcină e o conversație nouă, cu tot contextul proiectului. Ce se decide într-o conversație ajunge în celelalte doar dacă îl adăugați la cunoștințe.'],
  ],
  master: {
    name: 'Proiectul master al agenției',
    who: 'Pentru toată agenția',
    files: ['Procesele agenției, pas cu pas', 'Șabloanele de raport, propunere și mail', 'Tonul și standardele agenției', 'Checklist-ul de calitate înainte de livrare', 'Credențiale și studii de caz', 'Lecțiile învățate din proiecte'],
    use: 'Propuneri și licitații, new business, procese interne, formarea colegilor noi.',
  },
  clients: [
    { name: 'ADAMA România', files: ['Brief și contract cu KPI', 'Rapoarte Socialinsider', 'Monitorizări', 'Jurnal de decizii'] },
    { name: 'Caraiman', files: ['Brief digital 2026', 'Brandbook, 110 pagini', 'Contract și ore', 'Jurnal de decizii'] },
    { name: 'Medical Park', files: ['Brief', 'Ghid de răspunsuri', 'Reguli de escaladare', 'Jurnal de decizii'] },
  ],
  link: 'Proiectele nu moștenesc unul de la altul. Regulile de bază din master se copiază în instrucțiunile fiecărui proiect client, iar când se schimbă în master, se actualizează și acolo.',
  split: [
    ['Cum lucrăm noi', 'master', 'Procese, șabloane, standarde de calitate, tonul agenției'],
    ['Cum e clientul', 'client', 'Brief, brandbook, contract, KPI, ce a decis clientul'],
    ['Ce s-a întâmplat', 'client', 'Rapoarte, minute, jurnalul de decizii, lunar'],
    ['Ce am învățat', 'master', 'Ce a mers și ce nu, din toate proiectele'],
  ],
  benefits: [
    ['Context permanent', 'Nimeni nu mai explică brief-ul de la zero. Proiectul îl știe.'],
    ['Aceleași reguli pentru toți', 'Social media, account și design lucrează pe aceleași documente și aceleași instrucțiuni.'],
    ['Coleg nou, productiv din prima zi', 'Întreabă proiectul ce s-a decis și de ce, în loc să caute prin mailuri.'],
    ['Mai puține runde cu clientul', 'Ce are răspuns în documente se rezolvă intern; clientul primește doar deciziile lui.'],
  ],
  steps: [
    ['Creați proiectul master', 'Încărcați procesele, șabloanele și standardele agenției. Scrieți instrucțiunile de bază.'],
    ['Creați câte un proiect per client', 'Încărcați brief-ul, brandbook-ul, contractul și ultimele rapoarte. Copiați instrucțiunile de bază din master și adăugați regulile clientului.'],
    ['Dați acces echipei', 'Share project: „Can use” pentru cine lucrează în proiect, „Can edit” pentru cine îl întreține. Cere Claude Team sau Enterprise.'],
    ['Conectați aplicațiile', 'Fiecare om își conectează o dată Drive, Gmail, Calendar și Slack, din setările Claude.'],
    ['Lucrați în proiect', 'Orice sarcină pentru un client începe într-o conversație din proiectul lui. Deciziile importante se adaugă în jurnalul de decizii.'],
    ['Întrețineți-l lunar', 'Rapoartele și KPI-urile noi intră în proiect, iar instrucțiunile se ajustează după ce ați învățat.'],
  ],
  template: `Ești asistentul agenției pentru clientul ADAMA România.
Folosește mereu: brief-ul 2026, contractul cu KPI-urile și jurnalul de decizii din acest proiect.
Reguli:
- Cifrele se recalculează din datele brute, nu se copiază din rezumate.
- Engagement rate se calculează pe reach, ca în contract.
- Nimic nu pleacă la client fără verificarea echipei.
- Când ceva nu e în documente, spune asta și întreabă; nu inventa.
Ton către client: calm, clar, cu cifrele corecte și cu o propunere.`,
}

/* ───────────── Pagina de conectori: ce trebuie pentru fiecare demo ───────────── */
// kind: conector = oficial în directorul Claude; inclus = în Claude, fără configurare; export = fișier exportat; integrare = construită o dată

export const CATALOG_KINDS = {
  conector: { label: 'Conector oficial', note: 'Din directorul Claude. Fiecare om îl conectează o dată, cu contul lui.' },
  inclus: { label: 'Inclus în Claude', note: 'Nu cere nicio configurare.' },
  export: { label: 'Prin export', note: 'Nu are conector. Exportul obișnuit (CSV, PDF) intră în proiect.' },
  integrare: { label: 'Integrare dedicată', note: 'Nu are conector oficial. Se construiește o dată, de exemplu un conector propriu peste API.' },
}

export const CATALOG = [
  { id: 'drive', app: 'drive', name: 'Google Drive', kind: 'conector', does: 'Caută, citește, creează și actualizează fișiere, inclusiv documente și tabele. Poate partaja fișiere.', setup: 'Settings → Connectors → Google Drive, apoi autentificare cu contul Google al agenției.' },
  { id: 'gmail', app: 'gmail', name: 'Gmail', kind: 'conector', does: 'Caută și citește mailuri, creează ciorne, răspunde și etichetează. În agenție: doar ciorne, trimit oamenii.', setup: 'Settings → Connectors → Gmail. Regula „doar ciorne” se scrie în instrucțiunile proiectului.' },
  { id: 'calendar', app: 'calendar', name: 'Google Calendar', kind: 'conector', does: 'Citește ședințele și zilele importante, creează și actualizează evenimente.', setup: 'Settings → Connectors → Google Calendar.' },
  { id: 'slack', app: 'slack', name: 'Slack', kind: 'conector', does: 'Caută și citește canale și fire, trimite mesaje, creează canvas-uri.', setup: 'Settings → Connectors → Slack; adminul Slack aprobă aplicația o dată pentru workspace.' },
  { id: 'figma', app: 'figma', name: 'Figma', kind: 'conector', does: 'Citește machetele direct din Figma, ca să fie verificate față de brandbook înainte de export.', setup: 'Settings → Connectors → Figma. Opțional pentru demo-ul 12: poza merge și fără.' },
  { id: 'canva', app: 'canva', name: 'Canva', kind: 'conector', does: 'Creează și exportă materiale în Canva, pornind de la ce a construit Claude.', setup: 'Settings → Connectors → Canva. Opțional pentru demo-ul 11.' },
  { id: 'web', app: 'web', name: 'Căutare web', kind: 'inclus', does: 'Citește paginile publice: postările și profilurile competitorilor, articole, site-uri.', setup: 'Se activează din conversație. Paginile care cer login nu se pot citi.' },
  { id: 'files', app: 'file', name: 'Fișiere și proiecte', kind: 'inclus', does: 'Documente, PDF-uri, prezentări și poze încărcate direct în conversație sau în proiect.', setup: 'Nimic de configurat. Documentele de bază ale clientului stau în proiectul lui.' },
  { id: 'artifacts', app: 'code', name: 'Artefacte', kind: 'inclus', does: 'Claude construiește infografice, tabele și pagini editabile, ca în demo-ul 11.', setup: 'Nimic de configurat.' },
  { id: 'socialinsider', app: 'socialinsider', name: 'Socialinsider', kind: 'export', does: 'Exportul pe postare (reach, reacții, comentarii, distribuiri) intră în proiect; Claude recalculează din el.', setup: 'Export CSV din Socialinsider, la final de perioadă, salvat în folderul clientului din Drive.' },
  { id: 'monitor', app: 'monitor', name: 'Monitorizare media', kind: 'export', does: 'Exportul de mențiuni intră așa cum vine; Claude separă zgomotul și găsește temele recurente.', setup: 'Exportul obișnuit al platformei de monitorizare, salvat în Drive.' },
  { id: 'meta', app: 'facebook', name: 'Facebook și Instagram', kind: 'integrare', does: 'Citește comentariile de pe pagini și publică răspunsurile de rutină, după regulile clientului.', setup: 'Un conector propriu peste API-ul Meta, cu permisiunile paginii. Până atunci: export de comentarii și răspunsuri copiate de om.' },
]

// Ce folosește fiecare demo. required: fără el demo-ul nu merge; altfel e opțional.
export const DEMO_NEEDS = {
  filtrare: [{ id: 'monitor', required: true }, { id: 'meta', required: false, note: 'sau export de comentarii' }, { id: 'drive', required: true }],
  raport: [{ id: 'socialinsider', required: true }, { id: 'drive', required: true }],
  audit: [{ id: 'web', required: true }, { id: 'drive', required: false, note: 'pentru tabelul de audit' }],
  calendar: [{ id: 'drive', required: true }, { id: 'calendar', required: true }, { id: 'slack', required: false }],
  comentarii: [{ id: 'meta', required: true }, { id: 'drive', required: true, note: 'ghidul de răspunsuri' }, { id: 'slack', required: true, note: 'pentru urgențe' }],
  propunere: [{ id: 'files', required: true }, { id: 'drive', required: false }],
  contract: [{ id: 'drive', required: true }, { id: 'socialinsider', required: true }, { id: 'gmail', required: true }],
  intrebari: [{ id: 'files', required: true, note: 'brief și brandbook în proiect' }, { id: 'gmail', required: false, note: 'pentru mesajul final' }],
  mail: [{ id: 'gmail', required: true }, { id: 'drive', required: true }],
  sedinta: [{ id: 'calendar', required: true }, { id: 'gmail', required: true }, { id: 'drive', required: true }],
  infografic: [{ id: 'artifacts', required: true }, { id: 'canva', required: false }],
  vizual: [{ id: 'files', required: true, note: 'poza și brandbook-ul în proiect' }, { id: 'figma', required: false }],
}

export const SETUP_ORDER = [
  ['Claude Team pentru agenție', 'Proiectele partajate și administrarea conectorilor se fac la nivel de organizație.'],
  ['Adminul aprobă conectorii', 'Drive, Gmail, Calendar și Slack, apoi Figma și Canva pentru designeri.'],
  ['Fiecare om își conectează conturile', 'O singură dată, din setările Claude.'],
  ['Proiectul master și proiectele client', 'Ca în ghidul de la finalul paginii principale.'],
  ['Rutina de exporturi', 'Socialinsider și monitorizarea, lunar sau la final de perioadă, în folderul clientului din Drive.'],
  ['Integrarea Meta', 'Singura piesă care se construiește, pentru community management automat.'],
]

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

// Comentarii la postările proprii ADAMA, din aceeași perioadă. Ilustrative.
// reply: trebuie răspuns; priority: răspuns prioritar; topic: pentru temele recurente
export const OWN_COMMENTS = [
  { id: 'c1', post: 'KALIF', text: 'Unde găsesc KALIF în Dobrogea? La distribuitorul meu nu e.', reply: true, topic: 'Disponibilitate' },
  { id: 'c2', post: 'KALIF', text: 'Nici la noi, în Tulcea, nu se găsește.', reply: true, topic: 'Disponibilitate' },
  { id: 'c3', post: 'Trinity', text: 'Ce doză recomandați la grâu, toamna?', reply: true, topic: 'Doze' },
  { id: 'c4', post: 'Reel', text: 'Am aplicat anul trecut și nu a ținut pirul. Ce n-am făcut bine?', reply: true, priority: true, topic: 'Eficacitate' },
  { id: 'c5', post: 'Trinity', text: 'Frumos filmat!', topic: 'Apreciere' },
]

export const LISTENING = {
  important: [
    { source: 'Cotidianul Agricol', text: 'Sultan 50 SC, în presa de specialitate', why: 'Ajunge exact la fermieri' },
    { source: 'helloromania.uk', text: '„ADAMA oferă soluții împotriva insectelor”', why: 'Mesajul de brand, preluat corect' },
  ],
  recurring: { topic: 'Disponibilitatea KALIF', detail: '2 din 5 comentarii întreabă unde se găsește, în Dobrogea și Tulcea', action: 'Semnal pentru echipa de vânzări' },
}

/* ───────────── Exercițiul 1: raportul Socialinsider, pe postări ───────────── */
// Aceleași 3 postări ca în demo 2: reach 54.211, 36 de interacțiuni. KPI-urile din contract sunt ilustrative.

export const SI_POSTS = [
  { post: 'KALIF, rapiță', reach: 41676, pos: 18, neg: 1, comments: 3, shares: 2 },
  { post: 'Trinity, cereale de toamnă', reach: 7312, pos: 5, neg: 0, comments: 1, shares: 1 },
  { post: 'Reel „Ai investit prea mult…”', reach: 5223, pos: 3, neg: 1, comments: 1, shares: 0 },
]

export const SI_CLAIMS = [
  ['Engagement rate (by reach)', '2,05%, în creștere'],
  ['Reach total', '54.211'],
  ['Cea mai văzută postare', 'KALIF, 0 reach'],
]

export const CONTRACT_KPI = [
  ['Engagement rate pe reach', 'minimum 1%'],
  ['Reach în 15 zile', 'minimum 60.000'],
  ['Likability (reacții pozitive)', 'minimum 85%'],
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

// url: linkul postării reale. Gol = cardul deschide pagina competitorului de pe acel canal (din COMPETITOR_LINKS).
export const COMPETITOR_POSTS = [
  { platform: 'Facebook', date: '02.09', type: 'Foto', caption: 'Weekend la munte? Ciucaș vine cu tine.', pillar: 'Munte și natură', paid: false, url: '' },
  { platform: 'Instagram', date: '03.09', type: 'Reel', caption: 'Răsărit pe creastă, cu prietenii.', pillar: 'Prietenie', paid: false, url: '' },
  { platform: 'TikTok', date: '05.09', type: 'Video', caption: 'POV: ai ajuns primul la cabană.', pillar: 'Umor', paid: false, url: '' },
  { platform: 'Facebook', date: '08.09', type: 'Video', caption: 'Concurs: câștigă o excursie la cabană.', pillar: 'Concursuri', paid: true, url: '' },
  { platform: 'Instagram', date: '10.09', type: 'Carusel', caption: 'Ce pui în rucsac pentru o tură de o zi.', pillar: 'Munte și natură', paid: false, url: '' },
  { platform: 'YouTube', date: '12.09', type: 'Video', caption: 'Film de brand: muntele e mai aproape.', pillar: 'Brand', paid: true, url: '' },
  { platform: 'Instagram', date: '14.09', type: 'Reel', caption: 'Ediția de toamnă, în 10 secunde.', pillar: 'Produs', paid: true, url: '' },
  { platform: 'Facebook', date: '15.09', type: 'Carusel', caption: '5 trasee de toamnă în Carpați.', pillar: 'Munte și natură', paid: false, url: '' },
  { platform: 'TikTok', date: '17.09', type: 'Video', caption: 'Ce spui când cineva zice „mai e puțin”.', pillar: 'Umor', paid: false, url: '' },
  { platform: 'Instagram', date: '21.09', type: 'Foto', caption: 'Seara la cabană.', pillar: 'Prietenie', paid: false, url: '' },
  { platform: 'Facebook', date: '22.09', type: 'Foto', caption: 'Ediția limitată de toamnă e la raft.', pillar: 'Produs', paid: true, url: '' },
  { platform: 'TikTok', date: '25.09', type: 'Video', caption: 'Ediția de toamnă, unboxing.', pillar: 'Produs', paid: true, url: '' },
  { platform: 'Instagram', date: '27.09', type: 'Reel', caption: 'Concurs: excursie la cabană, pentru doi.', pillar: 'Concursuri', paid: true, url: '' },
  { platform: 'Facebook', date: '29.09', type: 'Foto', caption: 'Câștigătorii concursului din septembrie.', pillar: 'Concursuri', paid: false, url: '' },
]

// Linkurile reale ale paginilor Ciucaș. Completați-le aici o dată; pe scenă se pot lipi și direct în demo.
export const COMPETITOR_LINKS = [
  { platform: 'Facebook', url: '' },
  { platform: 'Instagram', url: '' },
  { platform: 'TikTok', url: '' },
  { platform: 'YouTube', url: '' },
]

// Privirea de ansamblu pe competitor, din eșantionul de mai sus și din profilul canalelor.
export const COMPETITOR_OVERVIEW = {
  positioning: 'Berea muntelui și a prieteniei: drumeții, cabană, concursuri cu excursii.',
  facts: [
    ['14', 'postări în septembrie'],
    ['43%', 'promovate (6 din 14)'],
    ['4', 'canale active, toate cu video'],
  ],
  strengths: ['Domină imaginarul de munte și natură', 'Concursurile cu excursii aduc interacțiune', 'Ton ironic pe TikTok, aproape de public tânăr'],
  forCaraiman: [
    'Muntele e deja al lor: Caraiman câștigă pe momentul de pauză, cabana, nu pe peisaj.',
    'TikTok e folosit puțin (3 postări): loc liber pentru umorul „cabanierului”.',
    'Promovează mult produsul; Caraiman poate construi întâi relevanța.',
  ],
}

export const CHANNEL_PROFILE = [
  { platform: 'Facebook', role: 'Comunitate și promoții', tone: 'Cald, informativ' },
  { platform: 'Instagram', role: 'Imagine și stil de viață', tone: 'Aspirațional, relaxat' },
  { platform: 'TikTok', role: 'Divertisment și reach', tone: 'Ironic, colocvial' },
  { platform: 'YouTube', role: 'Film de brand', tone: 'Cinematic' },
]

/* ───────────── Demo 6: Propunerea vs ToR ───────────── */
// Din propunerea tehnică reală (56 de slide-uri) și din Annex B, ToR, RFPS/LRPS-2026-9205086.
// Persoanele publice din propunere nu sunt numite aici: site-ul poate fi public.

export const TENDER_SOURCES = [
  { doc: 'Propunere', ref: 'Slide 3, 20, 45', text: '„Chapter 01 of 05”, apoi „05 of 06” și „06 of 06”' },
  { doc: 'Propunere', ref: 'Slide 5', text: '6% dintre adolescenți au încercat o substanță ilicită (ESPAD 2024)' },
  { doc: 'Propunere', ref: 'Slide 11', text: 'Insight-ul: povestea Christiane F., Berlin 1978' },
  { doc: 'Propunere', ref: 'Slide 32', text: 'Secțiunea 14–17: „We co-create with tweens”' },
  { doc: 'Propunere', ref: 'Slide 36', text: 'Trei persoane publice excluse, fiecare cu motivul' },
  { doc: 'Propunere', ref: 'Slide 46–50', text: 'Media gratuită: radio edit ca PSA, podcasturi, presă' },
  { doc: 'Propunere', ref: 'Slide 51', text: 'KPI: 900K sesiuni pe pagină, 100K înscrieri, „13% of visits”' },
  { doc: 'Propunere', ref: 'Slide 52', text: '„From January 2026, on air for two years”' },
  { doc: 'ToR', ref: '§6', text: 'Pre-testare obligatorie în focus grupuri, înainte de producție' },
  { doc: 'ToR', ref: '§8', text: 'Livrabile D1.1–D4.2, cu rapoarte de performanță la două săptămâni' },
  { doc: 'ToR', ref: '§9', text: 'Criteriile de evaluare, de la gândire strategică la oferta financiară' },
  { doc: 'ToR', ref: '§11', text: 'Dosar: CV-uri, două campanii cu rezultate, dovezi media pro bono, experiență ONU' },
]

// status: strong = punctează, partial = punctează parțial, missing = nicio dovadă în propunere
export const TENDER_CRITERIA = [
  { name: 'Gândire strategică', status: 'strong', note: 'COM-B, insight-ul despre control, platforma „Control is the new cool”.', ref: 'Slide 11–17' },
  { name: 'Creativitate', status: 'strong', note: 'Două imnuri co-create cu adolescenții, „Cânt cine sunt”.', ref: 'Slide 21–25' },
  { name: 'Reach și engagement pe social', status: 'strong', note: '9–11M reach, 1,5M interacțiuni, ER estimat 7,5%.', ref: 'Slide 51' },
  { name: 'Idei virale', status: 'strong', note: '„We sing the comments” și Control Zone la Beach, Please!', ref: 'Slide 48–49' },
  { name: 'Calitatea strategiei media', status: 'partial', note: 'Ecosistemul e clar, dar lipsesc bugetul și calendarul de difuzare pe canale.', ref: 'Slide 46–50' },
  { name: 'Vizitatori unici pe pagina UNICEF', status: 'partial', note: 'Propunerea dă 900K sesiuni. ToR-ul cere vizitatori unici, care sunt mai puțini.', ref: 'Slide 51' },
  { name: 'Aplicabilitate', status: 'partial', note: 'Caravana e „nice to have”, turneul „optional”: evaluatorul citește nesiguranță.', ref: 'Slide 29, 46' },
  { name: 'Difuzare gratuită TV, radio, outdoor', status: 'partial', note: 'Radio edit ca PSA, dar fără posturi, audiență, număr de difuzări și perioadă. TV și outdoor lipsesc.', ref: 'Slide 50' },
  { name: 'Persoane publice care susțin campania', status: 'missing', note: 'Niciun nume confirmat. Slide-ul 36 arată doar pe cine am exclus.', ref: 'Slide 34–37' },
  { name: 'Experiență cu campanii sociale în România', status: 'missing', note: 'Nicio campanie anterioară cu rezultate evaluate.', ref: 'ToR §9, §11' },
]

export const TENDER_FINDINGS = {
  mandatory: [
    { title: 'Pre-testarea înainte de producție', note: 'ToR-ul o cere ca fază separată. În propunere, focus grupurile sunt doar pentru insight.', ref: 'ToR §6 · slide 29, 32' },
    { title: 'Rapoartele la două săptămâni', note: 'D4.1 cere impresii, VCR și sentiment, la două săptămâni. Propunerea nu spune cum și cât de des se raportează.', ref: 'ToR §8' },
    { title: 'Metoda de evaluare a impactului', note: 'Propunerea promite „clean causal evidence”, fără să spună cum: grup de control, măsurare înainte și după.', ref: 'ToR §8, D4.2 · slide 55' },
    { title: 'Documentele din dosar', note: 'CV-uri, două campanii cu rezultate, dovada media pro bono, experiența ONU. Nu sunt în propunere: verificați că sunt în dosar.', ref: 'ToR §11' },
  ],
  risks: [
    { title: 'Motiv de excludere copiat', note: 'La una dintre cele trei persoane excluse, motivul e copiat de la alta: „Doping ban reduced on appeal”.', ref: 'Slide 36' },
    { title: 'Persoane publice numite', note: 'Trei persoane reale, numite ca excluse, cu acuzații. Într-un document UNICEF, exemplele anonimizate sunt mai sigure.', ref: 'Slide 36' },
    { title: 'Data de start a trecut', note: 'Campania pornește „din ianuarie 2026”. Suntem în octombrie 2026.', ref: 'Slide 52' },
    { title: 'Insight pornit de la droguri', note: 'Brief-ul cere zero mențiuni. Insight-ul e bun, dar pregătiți răspunsul la întrebarea evaluatorului.', ref: 'Slide 11 · ToR §2' },
  ],
  consistency: [
    { title: 'Contorul de capitole', note: '„01 of 05”, apoi „05 of 06” și „06 of 06”. Agenda are 6 capitole.', ref: 'Slide 3, 20, 45' },
    { title: 'Procentul de înscrieri', note: '100K din 900K înseamnă 11%, nu 13%.', ref: 'Slide 51' },
    { title: 'Segment greșit', note: 'Secțiunea pentru 14–17 spune „We co-create with tweens”.', ref: 'Slide 32' },
    { title: 'Cifra ESPAD', note: 'Propunerea: 6% (2024). ToR-ul: 9,5% (2021). O notă care explică diferența evită întrebarea.', ref: 'Slide 5 · ToR §1' },
    { title: 'Greșeli de tipar', note: '„oa sequel”, „artists goe”, „resiliene”, „worthy as they”.', ref: 'Slide 32, 45, 52, 55' },
  ],
  actions: [
    'Adăugați persoanele publice care și-au confirmat susținerea: e un criteriu de evaluare separat.',
    'Adăugați o campanie socială anterioară, cu rezultatele evaluate.',
    'Introduceți faza de pre-testare și rapoartele la două săptămâni: sunt obligatorii.',
    'Puneți cifre la difuzarea gratuită: posturi, audiență, număr de difuzări, perioadă.',
    'Corectați slide-ul 36, data de start, contorul, procentul și greșelile de tipar.',
  ],
}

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

/* ───────────── Sănătatea contractului ───────────── */
// Livrabilele vin din brief-ul Caraiman. Orele, tariful, timesheet-ul și cererile sunt ilustrative.

export const CONTRACT_SOURCES = [
  { app: 'drive', from: 'Contract Caraiman 2026, anexa 1', text: 'Facebook: 4 postări pe lună, 8–10 în campania NTP; 4 concursuri pe an; website' },
  { app: 'drive', from: 'Contract, anexa 2', text: '42 h pe lună incluse; peste, 70 € pe oră; 2 runde de revizie' },
  { app: 'drive', from: 'Contract, KPI', text: 'ER pe reach minimum 1%, lunar' },
  { app: 'sheets', from: 'Timesheet ianuarie–octombrie', text: '512 h lucrate, din 420 incluse' },
  { app: 'sheets', from: 'Tracker livrări', text: '72 de postări, 3 concursuri' },
  { app: 'socialinsider', from: 'Socialinsider, ianuarie–octombrie', text: 'ER 0,8% în afara campaniei, 1,6% în campania NTP' },
  { app: 'gmail', from: 'Cereri prin mail', text: '11 cereri în afara contractului: evenimente, rapoarte, traduceri' },
  { app: 'drive', from: 'Website, istoric', text: 'Ultima actualizare: iulie' },
]

// status: ok = în regulă, warn = de urmărit, bad = problemă (pierde bani sau un livrabil e ratat)
export const CONTRACT_HEALTH = {
  money: { value: '6.440 €', label: 'muncă nefacturată în 10 luni', detail: '92 h peste cele 420 incluse, la 70 € pe oră' },
  areas: [
    { area: 'Livrabile', status: 'ok', title: '72 de postări, peste planul maxim de 64', note: 'Concursuri: 3 din 4, al patrulea e în decembrie.' },
    { area: 'Ore', status: 'bad', title: '512 h lucrate, din 420 incluse', note: 'Din cele 92 h peste: 38 cereri noi, 32 postări peste plan, 22 revizii peste cele 2 runde.' },
    { area: 'Scope creep', status: 'bad', title: '11 cereri în afara contractului', note: 'Materiale pentru Sinaia Forever și AlbaFest, rapoarte ad-hoc, traduceri în engleză.' },
    { area: 'KPI', status: 'warn', title: 'ER 0,8% în afara campaniei, sub pragul de 1%', note: 'În campania NTP, 1,6%. Problema e volumul mic din lunile fără campanie.' },
    { area: 'Website', status: 'bad', title: 'Neatins din iulie', note: 'Livrabil din contract, fără actualizări de 3 luni. Risc la evaluarea anuală.' },
  ],
  discuss: [
    'Orele peste contract: facturăm cele 92 h sau ajustăm volumul pentru 2027.',
    'Cererile pentru evenimente devin un pachet separat, cu ore și preț.',
    'Website: plan de actualizare din noiembrie sau îl scoatem din contract.',
  ],
}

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
  text: 'Urgent: comentariu de sâmbătă, 21:40, cu dureri în piept. Am răspuns imediat pe pagină cu trimitere la 112, fără sfat medical. Vă rog să contactați persoana în privat.',
}
