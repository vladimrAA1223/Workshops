import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import ClaudeOrb from './ClaudeOrb'
import { EASE, fmt } from '../lib'

/**
 * Tiparul „Transformare”, același în toate demo-urile:
 * intrarea brută în stânga, Claude în centru, rezultatul curat în dreapta.
 *
 * Fazele: idle → gathering (elementele zboară spre centru) → thinking → building (rezultatul se construiește) → done.
 * Fiecare demo primește un `ctx` cu faza, câte elemente au fost citite (`processed`),
 * câți pași de rezultat au apărut (`revealed`) și `source(i)`, un ref pentru elementul de intrare i.
 */
export default function Transformation({
  inputTitle,
  inputMeta,
  outputTitle,
  outputMeta,
  thinking,
  building = 'Construiesc rezultatul',
  sourceCount,
  sourceNoun = 'elemente',
  stepCount,
  gatherEvery = 130,
  thinkFor = 2100,
  stepDelays,
  stepEvery = 420,
  renderInput,
  renderOutput,
  placeholder = 'Rezultatul se construiește aici.',
  wideOutput = false,
}) {
  const reduce = useReducedMotion()
  const [phase, setPhase] = useState('idle')
  const [processed, setProcessed] = useState(0)
  const [revealed, setRevealed] = useState(0)
  const [thinkIdx, setThinkIdx] = useState(0)
  const [ghosts, setGhosts] = useState([])
  const [elapsed, setElapsed] = useState(0)

  const timers = useRef([])
  const sources = useRef([])
  const stage = useRef(null)
  const orb = useRef(null)
  const ghostId = useRef(0)
  const startedAt = useRef(0)

  const clearTimers = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }
  useEffect(() => clearTimers, [])

  const source = useCallback((i) => (el) => {
    sources.current[i] = el
  }, [])

  const spawnGhost = (i) => {
    const el = sources.current[i]
    if (!el || !stage.current || !orb.current) return
    const s = stage.current.getBoundingClientRect()
    const r = el.getBoundingClientRect()
    const o = orb.current.getBoundingClientRect()
    const id = ++ghostId.current
    setGhosts((g) => [
      ...g,
      {
        id,
        x: r.left - s.left,
        y: r.top - s.top,
        w: r.width,
        h: r.height,
        tx: o.left - s.left + o.width / 2,
        ty: o.top - s.top + o.height / 2,
      },
    ])
  }

  const reset = () => {
    clearTimers()
    setPhase('idle')
    setProcessed(0)
    setRevealed(0)
    setThinkIdx(0)
    setGhosts([])
  }

  const run = () => {
    reset()
    startedAt.current = performance.now()
    setPhase('gathering')
    const at = (ms, fn) => timers.current.push(setTimeout(fn, ms))

    const g = reduce ? 0 : gatherEvery
    for (let i = 0; i < sourceCount; i++) {
      at(120 + i * g, () => {
        if (!reduce) spawnGhost(i)
        setProcessed(i + 1)
      })
    }

    let t = 120 + sourceCount * g + (reduce ? 0 : 750)
    const think = reduce ? 300 : thinkFor
    at(t, () => {
      setPhase('thinking')
      setThinkIdx(Math.min(1, thinking.length - 1))
    })
    const slice = think / Math.max(1, thinking.length - 1)
    for (let k = 2; k < thinking.length; k++) at(t + (k - 1) * slice, () => setThinkIdx(k))
    t += think

    at(t, () => setPhase('building'))
    for (let j = 0; j < stepCount; j++) {
      t += reduce ? 60 : stepDelays?.[j] ?? stepEvery
      at(t, () => setRevealed(j + 1))
    }
    t += reduce ? 100 : 750
    at(t, () => {
      setElapsed((performance.now() - startedAt.current) / 1000)
      setPhase('done')
    })
  }

  const running = phase !== 'idle' && phase !== 'done'
  const progress =
    phase === 'idle' ? 0 : phase === 'done' ? 1 : (processed * 0.45) / sourceCount + (phase === 'idle' || phase === 'gathering' ? 0 : 0.1) + (revealed * 0.45) / stepCount

  const centerStatus = {
    idle: 'Pregătit',
    gathering: thinking[0],
    thinking: thinking[thinkIdx],
    building,
    done: 'Gata',
  }[phase]

  const barStatus = {
    idle: `${sourceCount} ${sourceNoun} la intrare`,
    gathering: `Citește ${processed} din ${sourceCount}`,
    thinking: 'Analizează',
    building: `Construiește ${revealed} din ${stepCount}`,
    done: `Rezultat gata în ${fmt(elapsed, 1)} secunde`,
  }[phase]

  const ctx = { phase, processed, revealed, source, running, done: phase === 'done' }

  return (
    <div className="overflow-clip rounded-[26px] border border-line bg-surface shadow-panel">
      {/* bara de control */}
      <div className="relative flex items-center justify-between gap-3 px-4 py-3 sm:px-5">
        <div className="flex min-w-0 items-center gap-2.5 text-[13px] text-ink-2">
          <span
            className={`size-2 shrink-0 rounded-full transition-colors duration-300 ${
              phase === 'done' ? 'bg-keep' : running ? 'bg-accent' : 'bg-line-strong'
            }`}
          />
          <span className="truncate tabular-nums">{barStatus}</span>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <AnimatePresence initial={false}>
            {phase !== 'idle' && (
              <motion.button
                type="button"
                onClick={reset}
                initial={{ opacity: 0, x: 6 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 6 }}
                className="rounded-full px-3.5 py-2 text-[13px] font-medium text-ink-2 transition-colors hover:bg-paper hover:text-ink"
              >
                Resetează
              </motion.button>
            )}
          </AnimatePresence>
          <button
            type="button"
            onClick={run}
            disabled={running}
            className="group inline-flex items-center gap-2 rounded-full bg-ink py-2 pl-3.5 pr-4 text-[13.5px] font-medium text-white shadow-lift transition-[transform,background-color,opacity] hover:bg-[#262f45] active:scale-[0.97] disabled:opacity-55"
          >
            <svg viewBox="0 0 16 16" className="size-3.5" fill="currentColor" aria-hidden="true">
              <path d="M4.5 2.9v10.2c0 .6.66.97 1.17.65l8.1-5.1a.77.77 0 0 0 0-1.3l-8.1-5.1A.77.77 0 0 0 4.5 2.9Z" />
            </svg>
            {phase === 'done' ? 'Rulează din nou' : 'Rulează'}
          </button>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-px bg-line">
          <motion.div
            className={`h-full ${phase === 'done' ? 'bg-keep' : 'bg-accent'}`}
            animate={{ width: `${Math.min(1, progress) * 100}%`, opacity: phase === 'idle' ? 0 : 1 }}
            transition={{ duration: 0.4, ease: EASE }}
          />
        </div>
      </div>

      <div
        ref={stage}
        className={`relative grid ${
          wideOutput
            ? 'lg:grid-cols-[minmax(0,0.78fr)_184px_minmax(0,1.22fr)]'
            : 'lg:grid-cols-[minmax(0,1fr)_184px_minmax(0,1fr)]'
        }`}
      >
        <Pane title={inputTitle} meta={inputMeta} raw>
          {renderInput(ctx)}
        </Pane>

        {/* Claude */}
        <div
          className={`relative border-y border-line transition-colors duration-700 lg:border-x lg:border-y-0 ${
            running ? 'bg-accent-soft/60' : 'bg-surface'
          }`}
        >
          <div className="flex items-center gap-4 px-5 py-5 lg:sticky lg:top-[38vh] lg:flex-col lg:gap-5 lg:px-4 lg:py-12">
            <div ref={orb}>
              <ClaudeOrb phase={phase} beat={processed + revealed} size={reduce ? 72 : 80} />
            </div>
            <div className="min-w-0 lg:text-center">
              <div className="text-[13px] font-semibold text-ink">Claude</div>
              <div className="relative mt-0.5 h-10 lg:w-[152px]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.p
                    key={centerStatus}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.25 }}
                    className="text-[12.5px] leading-snug text-muted"
                  >
                    {centerStatus}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        <Pane title={outputTitle} meta={outputMeta}>
          {revealed === 0 ? <Placeholder text={placeholder} active={running} /> : renderOutput(ctx)}
        </Pane>

        <div className="pointer-events-none absolute inset-0 z-30 overflow-clip">
          {ghosts.map((g) => (
            <motion.div
              key={g.id}
              className="absolute left-0 top-0 border border-accent/50 bg-accent-soft/90 shadow-[0_6px_16px_-8px_rgba(79,91,232,.6)]"
              initial={{ x: g.x, y: g.y, width: g.w, height: g.h, opacity: 0.95, borderRadius: 10 }}
              animate={{ x: g.tx - 6, y: g.ty - 6, width: 12, height: 12, opacity: 0, borderRadius: 999 }}
              transition={{ duration: 0.78, ease: [0.65, 0, 0.35, 1], opacity: { duration: 0.78, ease: [0.8, 0, 1, 1] } }}
              onAnimationComplete={() => setGhosts((gs) => gs.filter((x) => x.id !== g.id))}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

function Pane({ title, meta, raw, children }) {
  return (
    <section className={`min-w-0 p-4 sm:p-6 ${raw ? 'bg-raw' : ''}`}>
      <header className="mb-4 flex items-baseline justify-between gap-3">
        <h3 className="text-[15px] font-semibold tracking-[-0.01em] text-ink">{title}</h3>
        {meta && <span className="text-right text-[12.5px] text-muted">{meta}</span>}
      </header>
      {children}
    </section>
  )
}

function Placeholder({ text, active }) {
  return (
    <div className="flex min-h-[300px] flex-col justify-between rounded-2xl border border-dashed border-line-strong/80 p-5">
      <div className="space-y-3">
        {[78, 92, 64, 86, 52].map((w, i) => (
          <div key={i} className={`h-2.5 rounded-full ${active ? 'skeleton' : 'bg-line/70'}`} style={{ width: `${w}%` }} />
        ))}
      </div>
      <p className="text-[13px] text-muted">{active ? 'Claude lucrează…' : text}</p>
    </div>
  )
}
