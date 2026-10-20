import { useState } from 'react'
import { motion } from 'framer-motion'
import Transformation from '../components/Transformation'
import { Tag } from '../components/ui'
import { CLIENT_QUESTIONS_A, FINDINGS, HOURS, STATUS, STRATEGY_LINES } from '../data-noi'
import { EASE } from '../lib'

// Ce rând de la intrare semnalează fiecare constatare.
const SOURCE_OF = { 1: 's1', 2: 's2', 3: 's3', 4: 's4', 5: 's5', 6: 'h1', 7: 's6' }
const ROW = {
  ok: 'border-keep/60 bg-keep-soft/50',
  fix: 'border-check/70 bg-check-soft/55',
  client: 'border-drop/60 bg-drop-soft/55',
}

// Ce face Claude în fundal, pentru banda „În culise”
const TRACE = [
  { phase: 'gathering', app: 'project', text: 'Deschide fragmentul de strategie și tabelul de ore' },
  { phase: 'gathering', app: 'project', text: 'Deschide brief-ul Caraiman 2026 și brandbook-ul de 110 pagini' },
  { phase: 'thinking', app: 'think', text: 'Tonul „cabanierului” e chiar cel din brandbook, p. 2' },
  { phase: 'thinking', app: 'think', text: 'Lângă logo merge tagline-ul scurt, nu cel lung (p. 55)' },
  { phase: 'thinking', app: 'think', text: 'Brief-ul cere 8–10 postări în lunile de trial, strategia are 4' },
  { phase: 'thinking', app: 'think', text: '8–10 postări × 4 h înseamnă 32–40 h, față de 16 h alocate' },
  { phase: 'building', app: 'docs', text: 'Notează 7 constatări, fiecare cu pagina sursă' },
  { phase: 'building', app: 'check', text: 'Separă: 3 în regulă, 2 rezolvăm intern, 2 decide clientul' },
  { phase: 'done', app: 'check', text: 'Două întrebări pentru client, fiecare cu o recomandare' },
]

export default function DemoABrief() {
  const [focus, setFocus] = useState(null)
  return (
    <Transformation
      inputTitle="Strategia și orele"
      inputMeta="fragment din draft, ilustrativ"
      outputTitle="Verificare înainte de trimitere"
      outputMeta="brief, brandbook, ore"
      thinking={[
        'Citesc strategia și orele',
        'Compar cu brief-ul',
        'Caut regula în brandbook',
        'Recalculez orele pentru trial',
      ]}
      building="Notez ce am găsit"
      sourceCount={STRATEGY_LINES.length + HOURS.length}
      sourceNoun="rânduri"
      gatherEvery={140}
      stepCount={FINDINGS.length + 1}
      stepDelays={[...FINDINGS.map(() => 650), 900]}
      wideOutput
      trace={TRACE}
      renderInput={(ctx) => <Input ctx={ctx} focus={focus} />}
      renderOutput={(ctx) => <Findings ctx={ctx} focus={focus} setFocus={setFocus} />}
    />
  )
}

function flagged(ctx, rowId) {
  const shown = FINDINGS.slice(0, Math.min(ctx.revealed, FINDINGS.length))
  return shown.find((f) => SOURCE_OF[f.id] === rowId) ?? null
}

function Input({ ctx, focus }) {
  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-line bg-surface">
        <div className="flex items-center justify-between border-b border-line px-4 py-2.5 text-[12px] text-muted">
          <span className="font-medium text-ink-2">Strategie Caraiman 2026, draft</span>
          <span>social media</span>
        </div>
        <ul className="py-2">
          {STRATEGY_LINES.map((l, i) => {
            const f = flagged(ctx, l.id)
            return (
              <motion.li
                key={l.id}
                ref={ctx.source(i)}
                animate={{ opacity: ctx.processed > i && !f ? 0.5 : 1 }}
                transition={{ duration: 0.4 }}
                className={`grid grid-cols-[84px_minmax(0,1fr)] gap-2 border-l-2 px-4 py-[7px] transition-colors duration-300 ${
                  f ? `${ROW[f.status]} ${focus === f.id ? 'ring-1 ring-inset ring-ink/15' : ''}` : 'border-transparent'
                }`}
              >
                <span className="pt-px text-[11.5px] font-semibold uppercase tracking-[0.06em] text-muted">{l.kind}</span>
                <span className="text-[13px] leading-snug text-ink-2">{l.text}</span>
              </motion.li>
            )
          })}
        </ul>
      </div>

      <div>
        <div className="mb-2 text-[12.5px] text-muted">Ore alocate pe lună (ilustrativ)</div>
        <ul className="overflow-hidden rounded-2xl border border-line bg-surface">
          {HOURS.map((h, j) => {
            const i = STRATEGY_LINES.length + j
            const f = flagged(ctx, h.id)
            return (
              <motion.li
                key={h.id}
                ref={ctx.source(i)}
                animate={{ opacity: ctx.processed > i && !f ? 0.5 : 1 }}
                className={`flex items-baseline justify-between gap-4 border-b border-l-2 border-b-line/80 px-4 py-2.5 last:border-b-0 ${
                  f ? ROW[f.status] : 'border-l-transparent'
                }`}
              >
                <span className="text-[13px] text-ink-2">
                  {h.k} {h.note && <span className="text-muted">({h.note})</span>}
                </span>
                <span className="text-[13.5px] font-semibold tabular-nums text-ink">{h.v}</span>
              </motion.li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

function Findings({ ctx, focus, setFocus }) {
  const shown = FINDINGS.slice(0, Math.min(ctx.revealed, FINDINGS.length))
  const counts = { ok: 0, fix: 0, client: 0 }
  shown.forEach((f) => counts[f.status]++)

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {Object.entries(STATUS).map(([k, s]) => (
          <Tag key={k} tone={s.tone}>
            {s.label}: {counts[k]}
          </Tag>
        ))}
      </div>

      <ol className="space-y-2.5">
        {shown.map((f) => {
          const s = STATUS[f.status]
          return (
            <motion.li
              key={f.id}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              <div
                onMouseEnter={() => setFocus(f.id)}
                onMouseLeave={() => setFocus(null)}
                className={`rounded-2xl border px-4 py-3 transition-colors ${
                  focus === f.id ? 'border-line-strong bg-paper/60' : 'border-line'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
                  <span className="flex items-center gap-2">
                    <span className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-muted">{f.area}</span>
                    <span className="text-[14px] font-semibold text-ink">{f.title}</span>
                  </span>
                  <Tag tone={s.tone}>{s.label}</Tag>
                </div>
                <p className="mt-1.5 text-[13px] leading-snug text-ink-2">
                  {f.rule} <span className="whitespace-nowrap text-muted">({f.ref})</span>
                </p>
              </div>
            </motion.li>
          )
        })}
      </ol>

      {ctx.revealed > FINDINGS.length && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="rounded-2xl border border-drop/20 bg-drop-soft/40 p-4"
        >
          <div className="text-[13.5px] font-semibold text-ink">De decis cu clientul, într-un singur mesaj</div>
          <ol className="mt-3 space-y-3">
            {CLIENT_QUESTIONS_A.map((q, i) => (
              <li key={q.q} className="grid grid-cols-[20px_minmax(0,1fr)] gap-2.5">
                <span className="grid size-5 place-items-center rounded-full bg-drop text-[11px] font-semibold text-white">{i + 1}</span>
                <div className="min-w-0">
                  <div className="text-[13.5px] font-medium text-ink">{q.q}</div>
                  <ul className="mt-1 space-y-0.5">
                    {q.options.map((o, k) => (
                      <li key={o} className="text-[13px] text-ink-2">
                        {String.fromCharCode(97 + k)}) {o}
                        {k === q.rec && <span className="ml-1.5 font-medium text-keep">· recomandat</span>}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-3 border-t border-drop/15 pt-3 text-[12.5px] leading-snug text-muted">
            Restul îl rezolvă echipa înainte de trimitere. Recomandările sunt propuneri: echipa decide ce pleacă.
          </p>
        </motion.div>
      )}
    </div>
  )
}
