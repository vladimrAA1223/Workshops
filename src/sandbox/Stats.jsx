import { useState } from 'react'
import { motion } from 'framer-motion'
import { CHALLENGES } from './challenges'
import { fetchStats } from './db'
import { EASE, fmt } from '../lib'

// Culori validate (CVD și contrast) pentru cele două serii; valorile apar mereu ca text lângă bare.
const SERIES = {
  inainte: { label: 'Înainte', color: '#D08A3A' },
  dupa: { label: 'După', color: '#4F5BE8' },
}

/** Panoul prezentatorului: statistica agregată, fără nume. */
export default function Stats() {
  const [state, setState] = useState({ status: 'idle', rows: [], at: null })

  const load = async () => {
    setState((s) => ({ ...s, status: 'loading' }))
    try {
      const rows = await fetchStats()
      setState({ status: 'ready', rows, at: new Date() })
    } catch {
      setState((s) => ({ ...s, status: 'error' }))
    }
  }

  const get = (cid, phase) => state.rows.find((r) => r.challenge_id === cid && r.phase === phase)
  const overall = (phase) => {
    const rs = state.rows.filter((r) => r.phase === phase && CHALLENGES.some((c) => c.id === r.challenge_id))
    const n = rs.reduce((s, r) => s + Number(r.answers), 0)
    if (!n) return null
    const w = (k) => rs.reduce((s, r) => s + Number(r[k]) * Number(r.answers), 0) / n
    return { answers: n, avg_score: w('avg_score'), followup_pct: w('followup_pct'), people: Math.max(...rs.map((r) => Number(r.people))) }
  }

  return (
    <div className="rounded-[26px] border border-line bg-surface p-5 shadow-panel sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 className="text-[16px] font-semibold text-ink">Statistica grupului</h3>
          <p className="mt-1 max-w-[60ch] text-[13.5px] leading-relaxed text-ink-2">
            Scorul mediu pe proces și procentul de răspunsuri corecte, înainte și după workshop. Fără nume; rândurile individuale sunt doar în baza de date.
          </p>
        </div>
        <div className="flex items-center gap-3">
          {state.at && (
            <span className="text-[12.5px] tabular-nums text-muted">
              actualizat la {state.at.toLocaleTimeString('ro-RO', { hour: '2-digit', minute: '2-digit' })}
            </span>
          )}
          <button
            type="button"
            onClick={load}
            disabled={state.status === 'loading'}
            className="rounded-full border border-line-strong px-4 py-2 text-[13.5px] font-medium text-ink transition-colors hover:border-ink/40 disabled:opacity-50"
          >
            {state.status === 'loading' ? 'Se încarcă…' : state.status === 'idle' ? 'Încarcă statistica' : 'Actualizează'}
          </button>
        </div>
      </div>

      {state.status === 'error' && (
        <p className="mt-5 rounded-xl bg-drop-soft px-4 py-3 text-[13.5px] text-drop">
          Statistica nu s-a putut încărca. Verifică conexiunea la internet și apasă din nou „Actualizează”.
        </p>
      )}

      {state.status !== 'idle' && state.status !== 'error' && (
        <>
          <div className="mt-6 flex gap-5 text-[12.5px] text-ink-2">
            {Object.values(SERIES).map((s) => (
              <span key={s.label} className="flex items-center gap-2">
                <span className="h-2.5 w-4 rounded-[3px]" style={{ background: s.color }} />
                {s.label}
              </span>
            ))}
          </div>
          <div className="-mx-1 mt-3 overflow-x-auto px-1">
            <table className="w-full min-w-[620px] border-collapse text-left text-[13px]">
              <thead>
                <tr className="border-b border-line-strong/70 text-[12px] text-muted">
                  <th className="py-2 pr-4 font-medium">Exercițiu</th>
                  <th className="py-2 pr-4 font-medium">Scor mediu (0–100)</th>
                  <th className="py-2 pr-4 text-right font-medium">Diferență</th>
                  <th className="py-2 pr-4 text-right font-medium">Întrebare corectă</th>
                  <th className="py-2 text-right font-medium">Răspunsuri</th>
                </tr>
              </thead>
              <tbody>
                {[...CHALLENGES.map((c) => ({ key: c.id, label: c.title, b: get(c.id, 'inainte'), a: get(c.id, 'dupa') })), { key: 'total', label: 'Toate exercițiile', b: overall('inainte'), a: overall('dupa'), total: true }].map(
                  (r) => (
                    <tr key={r.key} className={`border-b border-line/80 align-middle ${r.total ? 'font-semibold' : ''}`}>
                      <td className="max-w-[240px] py-3 pr-4 text-ink">{r.label}</td>
                      <td className="py-3 pr-4">
                        <PairBars before={r.b?.avg_score} after={r.a?.avg_score} />
                      </td>
                      <td className="py-3 pr-4 text-right tabular-nums text-ink">
                        {r.b && r.a ? `${Number(r.a.avg_score) - Number(r.b.avg_score) >= 0 ? '+' : '−'}${fmt(Math.abs(Number(r.a.avg_score) - Number(r.b.avg_score)), 1)}` : '–'}
                      </td>
                      <td className="py-3 pr-4 text-right tabular-nums text-ink-2">
                        {r.b ? `${fmt(Number(r.b.followup_pct))}%` : '–'} → {r.a ? `${fmt(Number(r.a.followup_pct))}%` : '–'}
                      </td>
                      <td className="py-3 text-right tabular-nums text-muted">
                        {r.b?.answers ?? 0} / {r.a?.answers ?? 0}
                      </td>
                    </tr>
                  ),
                )}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[12px] text-muted">Răspunsuri: înainte / după. Diferența e în puncte de scor.</p>
        </>
      )}
    </div>
  )
}

function PairBars({ before, after }) {
  return (
    <div className="space-y-1.5">
      {[
        ['inainte', before],
        ['dupa', after],
      ].map(([k, v]) => (
        <div key={k} className="flex items-center gap-2.5">
          <div className="h-2 w-[140px] overflow-hidden rounded-full bg-line/70">
            <motion.div
              className="h-full rounded-full"
              style={{ background: SERIES[k].color }}
              initial={{ width: 0 }}
              animate={{ width: `${v ?? 0}%` }}
              transition={{ duration: 0.7, ease: EASE }}
            />
          </div>
          <span className="w-10 text-[12.5px] tabular-nums text-ink-2">{v != null ? fmt(Number(v), 1) : '–'}</span>
        </div>
      ))}
    </div>
  )
}
