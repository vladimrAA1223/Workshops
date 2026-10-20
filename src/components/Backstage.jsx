import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { APPS, AppDot, AppTag } from './apps'
import { EASE, fmt } from '../lib'

/**
 * Banda „În culise”: ce face Claude în fundal, pe o singură linie.
 * Aplicațiile folosite se aprind pe rând; jurnalul complet se deschide la cerere.
 * `trace` vine din Transformation, cu momentul fiecărui pas (`t`, în secunde) deja calculat.
 */
export default function Backstage({ trace, shown, phase }) {
  const [open, setOpen] = useState(false)
  const apps = [...new Set(trace.map((e) => e.app))].filter((a) => !APPS[a]?.internal)
  const seen = new Set(trace.slice(0, shown).map((e) => e.app))
  const current = shown > 0 ? trace[shown - 1] : null
  const live = phase !== 'idle' && phase !== 'done'

  return (
    <div className="border-b border-line bg-paper/45">
      <div className="flex items-center gap-3 px-4 py-2.5 sm:px-5">
        <span className="flex shrink-0 items-center gap-2 text-[12.5px] font-semibold text-ink">
          <span className="relative grid size-2 place-items-center">
            {live && <span className="absolute size-2 animate-ping rounded-full bg-accent/60" />}
            <span className={`size-1.5 rounded-full ${live ? 'bg-accent' : phase === 'done' ? 'bg-keep' : 'bg-line-strong'}`} />
          </span>
          În culise
        </span>

        <ul className="hidden shrink-0 items-center gap-1 sm:flex" aria-label="Aplicații folosite">
          {apps.map((a) => {
            const active = current?.app === a && live
            return (
              <li key={a} className="relative">
                <motion.span
                  className="block rounded-md"
                  animate={{
                    opacity: seen.has(a) ? 1 : 0.38,
                    filter: seen.has(a) ? 'grayscale(0)' : 'grayscale(1)',
                    scale: active ? 1.12 : 1,
                    boxShadow: active ? '0 0 0 2px rgba(79,91,232,.45)' : '0 0 0 0px rgba(79,91,232,0)',
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <AppTag app={a} />
                </motion.span>
              </li>
            )
          })}
        </ul>

        <div className="relative h-5 min-w-0 flex-1 overflow-hidden">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.p
              key={current ? shown : 'idle'}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: EASE }}
              className="absolute inset-0 truncate text-[13px] leading-5 text-ink-2"
            >
              {current ? (
                <>
                  <span className={`font-medium ${current.app === 'think' ? 'text-accent' : 'text-ink'}`}>
                    {APPS[current.app]?.name}
                  </span>
                  <span className="text-muted"> · </span>
                  {current.text}
                </>
              ) : (
                <span className="text-muted">
                  {apps.length
                    ? `Aici vedeți ce face Claude în fundal: ${apps.map((a) => APPS[a].name).join(', ')}.`
                    : 'Aici vedeți ce face Claude în fundal.'}
                </span>
              )}
            </motion.p>
          </AnimatePresence>
        </div>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[12.5px] font-medium text-ink-2 transition-colors hover:bg-surface hover:text-ink"
        >
          Jurnal
          <span className="rounded-full bg-surface px-1.5 py-px text-[11.5px] tabular-nums text-muted ring-1 ring-line">
            {shown}/{trace.length}
          </span>
          <svg
            viewBox="0 0 16 16"
            className={`size-3 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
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
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 sm:px-5">
              <ol className="relative space-y-1.5 border-l border-line pl-4">
                {trace.map((e, i) => {
                  const on = i < shown
                  return (
                    <motion.li
                      key={i}
                      animate={{ opacity: on ? 1 : 0.35 }}
                      className="grid grid-cols-[8px_minmax(0,1fr)_auto] items-start gap-2.5"
                    >
                      <AppDot app={e.app} className={`mt-[6px] ${on ? '' : 'grayscale'}`} />
                      <p className="pt-px text-[13px] leading-snug text-ink-2">
                        <span className={`font-medium ${e.app === 'think' ? 'text-accent' : 'text-ink'}`}>{APPS[e.app]?.name}</span>{' '}
                        {e.text}
                      </p>
                      <span className="pt-px text-[11.5px] tabular-nums text-muted">{on ? `${fmt(e.t, 1)} s` : ''}</span>
                    </motion.li>
                  )
                })}
              </ol>
              <p className="mt-3 text-[12px] leading-snug text-muted">
                Simulare locală. În lucrul real, aceiași pași trec prin conectorii pe care îi aprobați, iar nimic nu se trimite fără voi.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
