// Verifică un vizual încărcat live față de brief-ul și brandbook-ul Caraiman.
// Rulează ca funcție Vercel (POST /api/check-image) și, în dezvoltare, prin middleware-ul din vite.config.js.
// Cheia vine din ANTHROPIC_API_KEY, setată în Vercel sau în .env.local. Nu ajunge niciodată în browser.

import Anthropic from '@anthropic-ai/sdk'

export const config = { maxDuration: 60 }

const MODEL = 'claude-opus-5-5'
const MAX_IMAGE_BYTES = 4 * 1024 * 1024
const MEDIA_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']

// Regulile din „Caraiman Brand Manual, EN, sept. 2024” (paginile din PDF-ul complet) și din brief-ul digital 2026.
const SYSTEM = `Ești sparring partner-ul de brand al agenției pentru clientul Caraiman (bere). Un designer îți arată un vizual și vrea să știe, înainte să ajungă la client, dacă respectă brief-ul și brandbook-ul.

Regulile de verificat, cu sursa:
1. Culori (brandbook p. 16): paletă caldă și naturală. Principale: verde P 350 C și gri P Cool Gray 1 C. Secundare: P 575 C, P 576 C, P 714 C, P 725 C, P 447 C. Se evită culorile stridente, electrice, neon sau foarte saturate; roșul aprins, magenta, movul, albastrul electric și verdele fluo sunt marcate ca greșite.
2. Logo (p. 3–11): nu se rotește, nu se distorsionează, nu își schimbă culorile, fără efecte; contrast suficient; fără fundaluri aglomerate sau cu modele (p. 11). Versiunea principală: gri deschis pe verde închis.
3. Tagline (p. 54–55): lângă logo se folosește varianta scurtă „Stai să-ți tragi sufletul”, centrată. Varianta lungă „Gust echilibrat, numai bun să-ți tragi sufletul” e doar unde omul are timp să citească.
4. Fonturi (p. 12–15): titlurile în Monea Alegante (serif, majuscule, cu contur); textul în Myriad Pro. Recunoaște doar stilul (serif clasic vs. sans modern); nu afirma cu certitudine numele fontului.
5. Cabana și peisajul (p. 17–24, p. 110): în KV cabana e elementul principal; pe Facebook se folosesc fotografii originale cu personajele campaniei, cu packshot vizibil sau cu asset-uri de brand. Peisaj montan minimalist: munți, brazi, râu.
6. Limba (p. 53–55, p. 110): toate exemplele, tagline-ul și CTA-urile sunt în română. Nu e regulă explicită: textul în altă limbă e o întrebare pentru client, nu o greșeală.
7. Ton (p. 2, p. 52–53): direct, cu umor, fără cuvinte pompoase, „ca un cabanier”. Cuvinte-cheie: pauză, cabană, să-ți tragi sufletul, fără fițe.
8. Consum responsabil (exemplele din p. 110 și legislația pentru bere): materialele au jos mesajul „Consumă Caraiman în mod responsabil” și pictogramele aferente.
9. Brief-ul digital 2026: Caraiman e „pauza binemeritată, ca o cabană în drum de munte”; pe Facebook, postările urmează acest mesaj.

Cum lucrezi:
- Te uiți doar la ce se vede în imagine. Dacă un text e prea mic sau neclar ca să-l citești, spui asta; nu inventezi.
- Pentru fiecare regulă alegi: ok (respectată), fix (de corectat intern, de designer), fail (încălcată clar) sau na (nu se aplică sau nu se poate verifica în imagine, de exemplu nu apare niciun logo).
- Dacă imaginea nu e un vizual de marketing (de exemplu o poză din sală), spui ce vezi, marchezi na ce nu se aplică și explici ce ar trebui să conțină ca să treacă verificarea.
- Verdictul: conform dacă nu e nimic de corectat; de_corectat dacă sunt doar lucruri pe care le rezolvă designerul; neconform dacă e o încălcare clară a brandbook-ului.
- clientQuestion: o singură întrebare pentru client, doar dacă e o decizie care chiar e a lui (de exemplu limba). Altfel, șir gol.
- Scrii în română corectă, cu diacritice, scurt și concret, ca pentru un coleg. Textul ajunge pe ecran în fața clientului, deci fără greșeli de ortografie. Nu inventezi coduri HEX.`

const SCHEMA = {
  type: 'object',
  properties: {
    verdict: { type: 'string', enum: ['conform', 'de_corectat', 'neconform'] },
    summary: { type: 'string', description: 'Una sau două propoziții: verdictul și motivul principal.' },
    seen: { type: 'string', description: 'Ce se vede în imagine, într-o propoziție.' },
    checks: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          rule: { type: 'string', description: 'Numele scurt al regulii, de exemplu „Culori”.' },
          status: { type: 'string', enum: ['ok', 'fix', 'fail', 'na'] },
          note: { type: 'string', description: 'Ce ai văzut și ce trebuie făcut, într-o propoziție.' },
          ref: { type: 'string', description: 'Sursa: pagina din brandbook sau brief-ul.' },
        },
        required: ['rule', 'status', 'note', 'ref'],
        additionalProperties: false,
      },
    },
    clientQuestion: { type: 'string' },
  },
  required: ['verdict', 'summary', 'seen', 'checks', 'clientQuestion'],
  additionalProperties: false,
}

function send(res, status, body) {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.end(JSON.stringify(body))
}

// Vercel parsează JSON-ul; middleware-ul Vite dă cererea brută.
async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body
  const chunks = []
  for await (const c of req) chunks.push(c)
  return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}')
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return send(res, 405, { error: 'Folosiți POST.' })
  if (!process.env.ANTHROPIC_API_KEY) {
    return send(res, 503, { error: 'Lipsește cheia API: setați ANTHROPIC_API_KEY în Vercel sau în .env.local.', code: 'no_key' })
  }

  let body
  try {
    body = await readBody(req)
  } catch {
    return send(res, 400, { error: 'Cererea nu e JSON valid.' })
  }
  const { image, mediaType } = body
  if (typeof image !== 'string' || !MEDIA_TYPES.includes(mediaType)) {
    return send(res, 400, { error: 'Trimiteți o imagine JPEG, PNG, WebP sau GIF.' })
  }
  if (Buffer.byteLength(image, 'base64') > MAX_IMAGE_BYTES) {
    return send(res, 413, { error: 'Imaginea e prea mare (maximum 4 MB).' })
  }

  const client = new Anthropic()
  const started = Date.now()
  try {
    const response = await client.beta.messages.create({
      model: MODEL,
      max_tokens: 4000,
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      // Răspuns rapid pe scenă: verificarea pe reguli clare nu cere gândire lungă.
      output_config: { effort: 'low', format: { type: 'json_schema', schema: SCHEMA } },
      system: SYSTEM,
      messages: [
        {
          role: 'user',
          content: [
            { type: 'image', source: { type: 'base64', media_type: mediaType, data: image } },
            { type: 'text', text: 'Verifică acest vizual pentru Caraiman, regulă cu regulă.' },
          ],
        },
      ],
    })

    if (response.stop_reason === 'refusal') {
      return send(res, 422, { error: 'Claude a refuzat să verifice această imagine. Încercați alt vizual.' })
    }
    const text = response.content.find((b) => b.type === 'text')?.text
    if (!text || response.stop_reason === 'max_tokens') {
      return send(res, 502, { error: 'Răspunsul a venit incomplet. Încercați din nou.' })
    }
    return send(res, 200, { result: JSON.parse(text), model: response.model, ms: Date.now() - started })
  } catch (error) {
    if (error instanceof Anthropic.AuthenticationError) {
      return send(res, 401, { error: 'Cheia API nu e validă.', code: 'bad_key' })
    }
    if (error instanceof Anthropic.RateLimitError) {
      return send(res, 429, { error: 'Prea multe cereri deodată. Încercați peste câteva secunde.' })
    }
    if (error instanceof Anthropic.APIError) {
      return send(res, 502, { error: `Eroare de la API (${error.status}).` })
    }
    if (error instanceof SyntaxError) {
      return send(res, 502, { error: 'Răspunsul nu a putut fi citit. Încercați din nou.' })
    }
    return send(res, 500, { error: 'Nu am putut contacta Claude. Verificați conexiunea.' })
  }
}
