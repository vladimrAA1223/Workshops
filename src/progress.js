import { useSyncExternalStore } from 'react'

// Progresul sesiunii: ce demo-uri au rulat și în cât timp. Ținut în browser, doar pentru ecranul prezentatorului.
const KEY = 'atelier-progress-v4'

// Resetare: progresul din versiunile de test se șterge din browser.
try {
  ;['atelier-progress-v1', 'atelier-progress-v2', 'atelier-progress-v3'].forEach((k) => localStorage.removeItem(k))
} catch {
  /* stocare indisponibilă */
}

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ?? {}
  } catch {
    return {}
  }
}

let state = load()
let last = null // ultimul demo terminat, pentru notificare
const subs = new Set()

function emit() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    // fără stocare: progresul rămâne doar în pagina deschisă
  }
  subs.forEach((f) => f())
}

export function markDone(id, seconds) {
  if (!id) return
  const prev = state[id]
  state = { ...state, [id]: { seconds: prev ? Math.min(prev.seconds, seconds) : seconds } }
  last = { id, seconds, at: Date.now(), first: !prev }
  emit()
}

export function resetProgress() {
  state = {}
  last = null
  emit()
}

const subscribe = (f) => {
  subs.add(f)
  return () => subs.delete(f)
}

export function useProgress() {
  return useSyncExternalStore(subscribe, () => state)
}

export function useLastDone() {
  return useSyncExternalStore(subscribe, () => last)
}

// 90 → „1 h 30 min”, 45 → „45 min”
export function fmtMinutes(min) {
  const h = Math.floor(min / 60)
  const m = Math.round(min % 60)
  if (!h) return `${m} min`
  return m ? `${h} h ${m} min` : `${h} h`
}
