import { useSyncExternalStore } from 'react'
import { CHALLENGES } from './challenges'

// O singură sesiune pentru tot sandbox-ul, împărțită de secțiunea de dinainte și de cea de după demo-uri.
// Se păstrează în browser, ca participantul să poată reîncărca pagina fără să piardă ce a făcut.

const STORE = 'atelier-sandbox-v7'
const listeners = new Set()

// Resetare: progresul și răspunsurile netrimise din versiunile de test se șterg din browser.
try {
  ;['atelier-sandbox-v1', 'atelier-sandbox-v2', 'atelier-sandbox-v3', 'atelier-sandbox-v4', 'atelier-sandbox-v5', 'atelier-sandbox-v6', 'atelier-sandbox-queue-v1', 'atelier-sandbox-queue-v2', 'atelier-sandbox-queue-v3', 'atelier-sandbox-queue-v4', 'atelier-sandbox-queue-v5'].forEach((k) => localStorage.removeItem(k))
} catch {
  /* stocare indisponibilă */
}

function load() {
  try {
    const s = JSON.parse(localStorage.getItem(STORE))
    // O sesiune cu exerciții care nu mai există începe de la zero.
    if (s && Object.keys(s.answers || {}).some((id) => !CHALLENGES.some((c) => c.id === id))) return null
    return s || null
  } catch {
    return null
  }
}

let state = load()

export function setSession(next) {
  state = typeof next === 'function' ? next(state) : next
  try {
    if (state) localStorage.setItem(STORE, JSON.stringify(state))
    else localStorage.removeItem(STORE)
  } catch {
    /* stocare indisponibilă: sesiunea ține doar cât e pagina deschisă */
  }
  listeners.forEach((fn) => fn())
}

export function useSession() {
  return useSyncExternalStore(
    (fn) => {
      listeners.add(fn)
      return () => listeners.delete(fn)
    },
    () => state,
  )
}

export function uuid() {
  if (crypto?.randomUUID) return crypto.randomUUID()
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0
    return (c === 'x' ? r : (r & 3) | 8).toString(16)
  })
}
