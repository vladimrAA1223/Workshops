import { useState } from 'react'
import { motion } from 'framer-motion'
import { CHALLENGES, PARTS } from './challenges'
import { fetchStats } from './db'
import { EASE, fmt } from '../lib'

// Culori validate (CVD și contrast) pentru cele două serii; valorile apar mereu ca text lângă bare.
const SERIES = {
  inainte: { label: 'Înainte de demo-uri', color: '#D08A3A' },
  dupa: { label: 'După demo-uri', color: '#4F5BE8' },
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

  // Fiecare exercițiu aparține unei singure părți, deci luăm rândul cu faza lui.
  const row = (c) => state.rows.find((r) => r.challenge_id === c.id && r.phase === c.part)
  const byPart = (part) => {
    const rs = CHALLENGES.filter((c) => c.part === part).map(row).filter(Boolean)
    const n = rs.reduce((s, r) => s + Number(r.answers), 0)
    if (!n) return null
    const w = (k) => rs.reduce((s, r) => s + Number(r[k]) * Number(r.answers), 0) / n
    return { answers: n, avg_score: w('avg_score'), followup_pct: w('followup_pct') }
  }
  const before = byPart('inainte')
  const after = byPart('dupa')

  return (
    <div className="rounded-[26px] border border-line bg-surface p-5 shadow-panel sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 className="text-[16px] font-semibold text-ink">Statistica grupului</h3>
          <p className="mt-1 max-w-[60ch] text-[13.5px] leading-relaxed text-ink-2">
            Scorul mediu pe proces și procentul de răspunsuri corecte. Exercițiul 1 e înainte de demo-uri, 2 și 3 după. Fără nume; rândurile individuale sunt doar în baza de date.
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
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {[
              ['inainte', before],
              ['dupa', after],
            ].map(([k, v]) => (
              <div key={k} className="rounded-2xl border border-line p-4">
                <div className="flex items-center gap-2 text-[12.5px] text-ink-2">
                  <span className="h-2.5 w-4 rounded-[3px]" style={{ background: SERIES[k].color }} />
                  {SERIES[k].label}
                </div>
                <div className="mt-2 font-display text-[34px] font-semibold leading-none tracking-[-0.03em] tabular-nums text-ink">
                  {v ? fmt(v.avg_score, 1) : '–'}
                </div>
                <div className="mt-1.5 text-[12.5px] text-muted">
                  {v ? `scor mediu, ${v.answers} răspunsuri, ${fmt(v.followup_pct)}% întrebări corecte` : 'încă niciun răspuns'}
                </div>
              </div>
            ))}
            <div className="rounded-2xl bg-paper p-4">
              <div className="text-[12.5px] text-ink-2">Diferența</div>
              <div className="mt-2 font-display text-[34px] font-semibold leading-none tracking-[-0.03em] tabular-nums text-ink">
                {before && after ? `${after.avg_score - before.avg_score >= 0 ? '+' : '−'}${fmt(Math.abs(after.avg_score - before.avg_score), 1)}` : '–'}
              </div>
              <div className="mt-1.5 text-[12.5px] text-muted">puncte de scor, după față de înainte</div>
            </div>
          </div>

          <div className="-mx-1 mt-6 overflow-x-auto px-1">
            <table className="w-full min-w-[560px] border-collapse text-left text-[13px]">
              <thead>
                <tr className="border-b border-line-strong/70 text-[12px] text-muted">
                  <th className="py-2 pr-4 font-medium">Exercițiu</th>
                  <th className="py-2 pr-4 font-medium">Când</th>
                  <th className="py-2 pr-4 font-medium">Scor mediu (0–100)</th>
                  <th className="py-2 pr-4 text-right font-medium">Întrebare corectă</th>
                  <th className="py-2 text-right font-medium">Răspunsuri</th>
                </tr>
              </thead>
              <tbody>
                {CHALLENGES.map((c, i) => {
                  const r = row(c)
                  return (
                    <tr key={c.id} className="border-b border-line/80 align-middle">
                      <td className="max-w-[260px] py-3 pr-4 text-ink">
                        <span className="mr-2 tabular-nums text-muted">{i + 1}</span>
                        {c.title}
                      </td>
                      <td className="py-3 pr-4 text-ink-2">{PARTS[c.part].label}</td>
                      <td className="py-3 pr-4">
                        <div className="flex items-center gap-2.5">
                          <div className="h-2 w-[140px] overflow-hidden rounded-full bg-line/70">
                            <motion.div
                              className="h-full rounded-full"
                              style={{ background: SERIES[c.part].color }}
                              initial={{ width: 0 }}
                              animate={{ width: `${r ? Number(r.avg_score) : 0}%` }}
                              transition={{ duration: 0.7, ease: EASE }}
                            />
                          </div>
                          <span className="w-10 text-[12.5px] tabular-nums text-ink-2">{r ? fmt(Number(r.avg_score), 1) : '–'}</span>
                        </div>
                      </td>
                      <td className="py-3 pr-4 text-right tabular-nums text-ink-2">{r ? `${fmt(Number(r.followup_pct))}%` : '–'}</td>
                      <td className="py-3 text-right tabular-nums text-muted">{r?.answers ?? 0}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  )
}
