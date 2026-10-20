import { useState } from 'react'
import { motion } from 'framer-motion'
import Transformation from '../components/Transformation'
import { FLAGS, PROPOSAL } from '../data'
import { EASE } from '../lib'

// Ce face Claude în fundal, pentru banda „În culise”
const TRACE = [
  { phase: 'gathering', app: 'drive', text: 'Deschide propunerea tehnică' },
  { phase: 'gathering', app: 'drive', text: 'Deschide brief-ul (ToR), pentru comparație' },
  { phase: 'thinking', app: 'think', text: 'Perioada din propunere nu e cea din ToR' },
  { phase: 'thinking', app: 'think', text: 'Capitolul 05 apare o dată „of 05” și o dată „of 06”' },
  { phase: 'thinking', app: 'think', text: '100K din 900K înseamnă 11%, nu 13%' },
  { phase: 'building', app: 'docs', text: 'Lasă un comentariu pe fiecare rând cu problemă' },
  { phase: 'done', app: 'check', text: '3 neconcordanțe, fiecare cu rândul exact' },
]

export default function Demo4Proposal() {
  const [focus, setFocus] = useState(null)
  return (
    <Transformation
      inputTitle="Propunerea tehnică"
      inputMeta={`${PROPOSAL.length} rânduri, capitolele 4–5`}
      outputTitle="Neconcordanțe față de brief"
      outputMeta="fiecare cu rândul ei"
      thinking={[
        'Citesc propunerea rând cu rând',
        'Compar perioada cu brief-ul',
        'Verific numerotarea capitolelor',
        'Refac calculele din text',
      ]}
      building="Marchez neconcordanțele"
      sourceCount={PROPOSAL.length}
      sourceNoun="rânduri"
      gatherEvery={95}
      stepCount={FLAGS.length + 1}
      stepDelays={[400, 1000, 1000, 900]}
      trace={TRACE}
      renderInput={(ctx) => <Document ctx={ctx} focus={focus} />}
      renderOutput={(ctx) => <Flags ctx={ctx} focus={focus} setFocus={setFocus} />}
    />
  )
}

function Document({ ctx, focus }) {
  return (
    <div className="rounded-2xl border border-line bg-surface shadow-[0_1px_0_rgba(27,34,51,.03)]">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5 text-[12px] text-muted">
        <span className="font-medium text-ink-2">Technical proposal, draft</span>
        <span>verificat față de: brief (ToR)</span>
      </div>
      <ol className="py-3 font-[inherit]">
        {PROPOSAL.map((l, i) => {
          const flag = l.flag && ctx.revealed > l.flag ? l.flag : null
          const focused = flag && focus === flag
          return (
            <motion.li
              key={l.n}
              ref={ctx.source(i)}
              animate={{ opacity: ctx.processed > i && !flag ? 0.55 : 1 }}
              transition={{ duration: 0.4 }}
              className={`relative grid grid-cols-[38px_minmax(0,1fr)] gap-2 border-l-2 py-[5px] pr-4 transition-colors duration-300 ${
                flag
                  ? focused
                    ? 'border-check bg-check-soft'
                    : 'border-check/70 bg-check-soft/55'
                  : 'border-transparent'
              } ${l.kind === 'chapter' && l.n !== 1 ? 'mt-3' : ''}`}
            >
              <span className="select-none pr-1 text-right text-[11.5px] leading-[1.55rem] tabular-nums text-line-strong">
                {l.n}
              </span>
              <span
                className={
                  l.kind === 'chapter'
                    ? 'text-[11.5px] font-semibold uppercase leading-[1.55rem] tracking-[0.08em] text-muted'
                    : l.kind === 'heading'
                      ? 'text-[15px] font-semibold leading-[1.55rem] text-ink'
                      : 'text-[13px] leading-[1.55rem] text-ink-2'
                }
              >
                {l.text}
              </span>
              {flag && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                  className="absolute -left-[11px] top-1/2 grid size-5 -translate-y-1/2 place-items-center rounded-full bg-check text-[11px] font-semibold text-white ring-2 ring-surface"
                >
                  {flag}
                </motion.span>
              )}
            </motion.li>
          )
        })}
      </ol>
    </div>
  )
}

function Flags({ ctx, focus, setFocus }) {
  const shown = FLAGS.slice(0, Math.min(ctx.revealed, FLAGS.length))
  return (
    <div className="space-y-3">
      <ol className="space-y-3">
        {shown.map((f) => (
          <motion.li
            key={f.id}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <button
              type="button"
              onMouseEnter={() => setFocus(f.id)}
              onMouseLeave={() => setFocus(null)}
              onFocus={() => setFocus(f.id)}
              onBlur={() => setFocus(null)}
              className={`grid w-full grid-cols-[22px_minmax(0,1fr)] gap-3 rounded-2xl border p-4 text-left transition-colors ${
                focus === f.id ? 'border-check/50 bg-check-soft/50' : 'border-line hover:border-line-strong'
              }`}
            >
              <span className="mt-px grid size-[22px] place-items-center rounded-full bg-check text-[11.5px] font-semibold text-white">
                {f.id}
              </span>
              <span className="min-w-0">
                <span className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <span className="text-[14px] font-semibold text-ink">{f.title}</span>
                  <span className="text-[12px] tabular-nums text-muted">
                    {f.lines.length > 1 ? `rândurile ${f.lines.join(' și ')}` : `rândul ${f.lines[0]}`}
                  </span>
                </span>
                <span className="mt-1 block text-[14px] text-ink">{f.quote}</span>
                <span className="mt-1 block text-[13px] leading-snug text-ink-2">{f.verdict}</span>
              </span>
            </button>
          </motion.li>
        ))}
      </ol>

      {ctx.revealed > FLAGS.length && (
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="rounded-xl bg-paper px-4 py-3 text-[13px] leading-snug text-ink-2"
        >
          <span className="font-medium text-ink">3 neconcordanțe în {PROPOSAL.length} rânduri.</span> Treci cu mouse-ul peste una ca să vezi rândul din propunere.
        </motion.p>
      )}
    </div>
  )
}
