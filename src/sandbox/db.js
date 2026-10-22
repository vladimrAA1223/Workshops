// Trimite răspunsurile în Supabase (tabelul public.sandbox_answers).
// Cheia publishable e făcută să fie publică: tabelul acceptă doar inserări, iar rândurile nu pot fi citite din API.
// Dacă nu e conexiune, răspunsul rămâne în coadă locală și se retrimite automat.

const URL = import.meta.env.VITE_SUPABASE_URL || 'https://xveptrxuekhrfzpughzb.supabase.co'
const KEY = import.meta.env.VITE_SUPABASE_KEY || 'sb_publishable_AYDXyJIi5tWUoBm-ed9CSQ_Nrdlsae3'
const QUEUE_KEY = 'atelier-sandbox-queue-v6'

const headers = {
  apikey: KEY,
  'Content-Type': 'application/json',
}

function readQueue() {
  try {
    return JSON.parse(localStorage.getItem(QUEUE_KEY) || '[]')
  } catch {
    return []
  }
}
function writeQueue(q) {
  try {
    localStorage.setItem(QUEUE_KEY, JSON.stringify(q))
  } catch {
    /* stocare indisponibilă */
  }
}

async function insert(row) {
  const res = await fetch(`${URL}/rest/v1/sandbox_answers`, {
    method: 'POST',
    headers: { ...headers, Prefer: 'return=minimal' },
    body: JSON.stringify(row),
  })
  // 409 = răspunsul pentru această provocare există deja în sesiune; îl tratăm ca salvat.
  if (!res.ok && res.status !== 409) throw new Error(`Supabase ${res.status}`)
}

/** Salvează un răspuns. Întoarce 'saved' sau 'queued'. */
export async function saveAnswer(row) {
  try {
    await insert(row)
    flushQueue()
    return 'saved'
  } catch {
    writeQueue([...readQueue().filter((r) => !(r.session_id === row.session_id && r.challenge_id === row.challenge_id)), row])
    return 'queued'
  }
}

/** Retrimite ce a rămas în coadă. Întoarce câte au rămas netrimise. */
export async function flushQueue() {
  const q = readQueue()
  const left = []
  for (const row of q) {
    try {
      await insert(row)
    } catch {
      left.push(row)
    }
  }
  writeQueue(left)
  return left.length
}

export function pendingCount() {
  return readQueue().length
}

/** Statistica agregată (fără nume), pentru prezentator. */
export async function fetchStats() {
  const res = await fetch(`${URL}/rest/v1/rpc/sandbox_stats`, {
    method: 'POST',
    headers,
    body: '{}',
  })
  if (!res.ok) throw new Error(`Supabase ${res.status}`)
  return res.json()
}
