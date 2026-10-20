import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { DEMOS } from '../data'
import { EASE, fmt } from '../lib'
import { fmtMinutes, resetProgress, useLastDone, useProgress } from '../progress'

export function useSessionStats() {
  const progress = useProgress()
  const done = DEMOS.filter((d) => progress[d.id])
  return {
    progress,
    count: done.length,
    total: DEMOS.length,
    manual: done.reduce((s, d) => s + (d.manual ?? 0), 0),
    seconds: done.reduce((s, d) => s + progress[d.id].seconds, 0),
    next: DEMOS.find((d) => !progress[d.id]),
  }
}

export function Ring({ value, size = 18, stroke = 2.5 }) {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90 shrink-0" aria-hidden="true">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--color-line)" strokeWidth={stroke} />
      <motion.circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={value >= 1 ? 'var(--color-keep)' : 'var(--color-accent)'}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={c}
        initial={false}
        animate={{ strokeDashoffset: c * (1 - value) }}
        transition={{ duration: 0.7, ease: EASE }}
      />
    </svg>
  )
}

export function Check({ className = 'size-4' }) {
  return (
    <span className={`grid shrink-0 place-items-center rounded-full bg-keep text-white ${className}`} aria-hidden="true">
      <svg viewBox="0 0 16 16" className="size-[70%]" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3.5 8.5l3 3 6-7" />
      </svg>
    </span>
  )
}

/** Colțul de progres: apare după primul demo rulat. Arată câte au rulat și cât lucru manual au înlocuit. */
export function ProgressDock() {
  const { progress, count, total, manual, seconds } = useSessionStats()
  const last = useLastDone()
  const [open, setOpen] = useState(false)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    if (!last || Date.now() - last.at > 1500) return
    const demo = DEMOS.find((d) => d.id === last.id)
    setToast({ ...last, demo })
    const t = setTimeout(() => setToast(null), 4200)
    return () => clearTimeout(t)
  }, [last])

  if (!count) return null
  const complete = count === total

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2 md:bottom-6 md:right-6">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.at}
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="pointer-events-auto flex max-w-[320px] items-start gap-3 rounded-2xl border border-line bg-surface p-3.5 pr-4 shadow-panel"
            role="status"
          >
            <Check className="mt-0.5 size-5" />
            <div className="min-w-0 text-[13px] leading-snug">
              <div className="font-semibold text-ink">
                {complete ? `Toate cele ${total} demo-uri au rulat` : `${toast.demo.n} · ${toast.demo.title}`}
              </div>
              <div className="mt-0.5 text-ink-2">
                {complete
                  ? `~${fmtMinutes(manual)} de lucru manual, în ${fmt(seconds, 0)} secunde.`
                  : `Gata în ${fmt(toast.seconds, 1)} s. De mână: ~${fmtMinutes(toast.demo.manual)}.`}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        layout
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE }}
        className="pointer-events-auto overflow-hidden rounded-[20px] border border-line bg-surface/95 shadow-panel backdrop-blur"
      >
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="w-[288px] overflow-hidden"
            >
              <div className="px-4 pb-1 pt-4">
                <div className="text-[13px] font-semibold text-ink">Progresul sesiunii</div>
                <dl className="mt-3 grid grid-cols-2 gap-2">
                  <div className="rounded-xl bg-paper px-3 py-2">
                    <dd className="font-display text-[18px] font-semibold tracking-[-0.02em] text-ink">~{fmtMinutes(manual)}</dd>
                    <dt className="text-[11.5px] text-muted">lucru manual înlocuit</dt>
                  </div>
                  <div className="rounded-xl bg-paper px-3 py-2">
                    <dd className="font-display text-[18px] font-semibold tabular-nums tracking-[-0.02em] text-ink">{fmt(seconds, 0)} s</dd>
                    <dt className="text-[11.5px] text-muted">timp cu Claude</dt>
                  </div>
                </dl>
                <ul className="mt-3 space-y-0.5">
                  {DEMOS.map((d) => {
                    const p = progress[d.id]
                    return (
                      <li key={d.id}>
                        <a
                          href={`#${d.id}`}
                          onClick={() => setOpen(false)}
                          className="grid grid-cols-[20px_minmax(0,1fr)_auto] items-center gap-2.5 rounded-lg px-1.5 py-1.5 text-[13px] hover:bg-paper"
                        >
                          {p ? (
                            <Check className="size-[18px]" />
                          ) : (
                            <span className="grid size-[18px] place-items-center rounded-full border border-line-strong text-[9.5px] font-semibold text-muted">
                              {d.n.replace(/^0/, '')}
                            </span>
                          )}
                          <span className={`truncate ${p ? 'text-ink' : 'text-ink-2'}`}>{d.title}</span>
                          <span className="text-[11.5px] tabular-nums text-muted">{p ? `${fmt(p.seconds, 1)} s` : ''}</span>
                        </a>
                      </li>
                    )
                  })}
                </ul>
                <button
                  type="button"
                  onClick={() => {
                    resetProgress()
                    setOpen(false)
                  }}
                  className="mb-2 mt-2 text-[12px] font-medium text-muted underline decoration-line-strong underline-offset-4 hover:text-ink"
                >
                  Resetează progresul
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className={`flex w-full items-center gap-2.5 px-3.5 py-2.5 text-left ${open ? 'border-t border-line' : ''}`}
        >
          <Ring value={count / total} size={22} stroke={3} />
          <span className="text-[13px] font-semibold tabular-nums text-ink">
            {count}/{total}
          </span>
          <span className="text-[12.5px] text-ink-2">~{fmtMinutes(manual)} economisite</span>
          <svg
            viewBox="0 0 16 16"
            className={`ml-1 size-3 text-muted transition-transform duration-300 ${open ? '' : 'rotate-180'}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M4 6l4 4 4-4" />
          </svg>
        </button>
      </motion.div>
    </div>
  )
}
