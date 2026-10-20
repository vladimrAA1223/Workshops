import { motion } from 'framer-motion'
import Transformation from '../components/Transformation'
import { CORRECTIONS, REPORT_CLAIMS } from '../data'
import { EASE } from '../lib'

// Ce face Claude în fundal, pentru banda „În culise”
const TRACE = [
  { phase: 'gathering', app: 'socialinsider', text: 'Deschide raportul exportat: 4 indicatori-cheie' },
  { phase: 'gathering', app: 'facebook', text: 'Ia datele brute ale celor 3 postări' },
  { phase: 'thinking', app: 'think', text: 'Formula corectă: interacțiuni împărțit la reach' },
  { phase: 'thinking', app: 'think', text: '36 / 54.211 = 0,07%. Raportul spune 2,05%' },
  { phase: 'thinking', app: 'think', text: 'KALIF are 41.676 reach, raportul arată 0' },
  { phase: 'building', app: 'check', text: 'Recalculează fiecare indicator din datele brute' },
  { phase: 'building', app: 'check', text: 'Pune calculul lângă fiecare cifră corectată' },
  { phase: 'done', app: 'check', text: '4 din 4 cifre-cheie corectate' },
]

export default function Demo2Report() {
  return (
    <Transformation
      inputTitle="Raportul primit"
      inputMeta="generat automat"
      outputTitle="Cifrele recalculate"
      outputMeta="din datele postărilor"
      thinking={[
        'Citesc indicatorii din raport',
        'Iau datele brute ale celor 3 postări',
        'Recalculez engagementul pe reach',
        'Compar cu ce afirmă raportul',
      ]}
      building="Corectez cifrele"
      sourceCount={REPORT_CLAIMS.length}
      sourceNoun="indicatori"
      gatherEvery={220}
      stepCount={CORRECTIONS.length + 2}
      stepDelays={[300, 1100, 1100, 1100, 1100, 900]}
      trace={TRACE}
      renderInput={(ctx) => <ReportCard ctx={ctx} />}
      renderOutput={(ctx) => <Corrections ctx={ctx} />}
    />
  )
}

function ReportCard({ ctx }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
        <div className="min-w-0">
          <div className="truncate text-[13.5px] font-semibold text-ink">Raport de performanță Facebook</div>
          <div className="truncate text-[12px] text-muted">ADAMA România, 1–15 octombrie 2026</div>
        </div>
        <span className="shrink-0 rounded-md bg-paper px-2 py-1 text-[11.5px] font-medium text-ink-2">Socialinsider</span>
      </div>
      <div className="grid grid-cols-2 gap-px bg-line">
        {REPORT_CLAIMS.map((k, i) => {
          const flagged = ctx.revealed > i + 1
          return (
            <motion.div
              key={k.key}
              ref={ctx.source(i)}
              animate={{ opacity: ctx.processed > i && !flagged ? 0.55 : 1 }}
              className="relative min-h-[132px] bg-surface p-4"
            >
              <div className="pr-12 text-[12px] leading-snug text-muted">{k.label}</div>
              {k.post && (
                <div className="mt-2 flex items-center gap-2">
                  <span className="grid size-7 place-items-center rounded-md bg-gradient-to-br from-[#E7EFC9] to-[#C9DA8E] text-[10px] font-semibold text-[#3D5214]">
                    K
                  </span>
                  <span className="text-[13px] font-medium text-ink">{k.post}</span>
                </div>
              )}
              <div className="mt-2 flex items-baseline gap-1.5">
                <span
                  className={`font-display text-[30px] font-semibold leading-none tracking-[-0.03em] tabular-nums ${
                    flagged ? 'text-drop line-through decoration-2' : 'text-ink'
                  }`}
                >
                  {k.value}
                </span>
                {k.unit && <span className="text-[13px] text-muted">{k.unit}</span>}
              </div>
              {k.trend === 'up' && (
                <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-keep-soft px-2 py-0.5 text-[11.5px] font-medium text-keep">
                  <svg viewBox="0 0 12 12" className="size-2.5" fill="currentColor" aria-hidden="true">
                    <path d="M6 2l4 5H2z" />
                  </svg>
                  {k.note || 'în creștere'}
                </div>
              )}
              {flagged && (
                <motion.span
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute right-3 top-3 rounded-full bg-drop-soft px-2 py-0.5 text-[11px] font-semibold text-drop"
                >
                  Greșit
                </motion.span>
              )}
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

function Corrections({ ctx }) {
  const shown = CORRECTIONS.slice(0, Math.max(0, ctx.revealed - 1))
  return (
    <div className="space-y-3">
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3 rounded-xl bg-paper px-4 py-3 text-[13px] text-ink-2"
      >
        <span className="font-medium text-ink">Baza de calcul:</span>
        <span className="tabular-nums">3 postări, 54.211 reach, 36 interacțiuni</span>
      </motion.div>

      <ol className="space-y-3">
        {shown.map((c, i) => (
          <motion.li
            key={c.label}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="rounded-2xl border border-line p-4"
          >
            <div className="text-[12.5px] text-muted">{c.label}</div>
            <div className="mt-1.5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="relative text-[17px] tabular-nums text-drop/80">
                {c.wrong}
                <motion.span
                  className="absolute -inset-x-1 top-1/2 h-[1.5px] origin-left bg-drop"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.3, duration: 0.35, ease: EASE }}
                />
              </span>
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6, duration: 0.45, ease: EASE }}
                className="font-display text-[26px] font-semibold leading-none tracking-[-0.03em] tabular-nums text-ink"
              >
                {c.right}
              </motion.span>
            </div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.4 }}
              className="mt-2 text-[13.5px] leading-snug text-ink-2"
            >
              {c.note}
            </motion.p>
          </motion.li>
        ))}
      </ol>

      {ctx.revealed > CORRECTIONS.length + 1 && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="flex gap-3 rounded-2xl border border-keep/20 bg-keep-soft/70 p-4 text-[13.5px] leading-snug text-ink"
        >
          <span className="mt-[3px] size-2 shrink-0 rounded-full bg-keep" />
          <span>
            <span className="font-semibold">4 din 4 cifre-cheie erau greșite.</span> Corectate din datele postărilor, înainte ca raportul să ajungă la client.
          </span>
        </motion.div>
      )}
    </div>
  )
}
