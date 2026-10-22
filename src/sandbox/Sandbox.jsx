import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, Reorder, motion, useReducedMotion } from 'framer-motion'
import { CHALLENGES, CHALLENGE_DATA, PARTS, paletteOrder, partOf } from './challenges'
import { evaluate, solution } from './engine'
import { flushQueue, pendingCount, saveAnswer } from './db'
import { setSession, useSession, uuid } from './store'
import ClaudeOrb from '../components/ClaudeOrb'
import { EASE, fmt } from '../lib'

export const CATS = {
  date: { label: 'Date', bg: '#3E63B8' },
  analiza: { label: 'Analiză', bg: '#6A4BC4' },
  calcul: { label: 'Calcul', bg: '#1E7A63' },
  livrare: { label: 'Livrare', bg: '#A65A17' },
  echipa: { label: 'Echipă', bg: '#A83C67' },
}

const STATUS = {
  ok: { label: 'Corect', cls: 'text-keep' },
  order: { label: 'Ordine greșită', cls: 'text-check' },
  waste: { label: 'Ineficient', cls: 'text-check' },
  harm: { label: 'Greșit', cls: 'text-drop' },
  missing: { label: 'Lipsește', cls: 'text-drop' },
}

/**
 * O parte a sandbox-ului: `inainte` (primul exercițiu, înainte de demo-uri) sau `dupa` (ultimele două).
 * Ambele părți folosesc aceeași sesiune, deci numele se scrie o singură dată.
 * `afterHref` = unde trimite rezumatul primei părți (de obicei primul demo).
 */
export default function Sandbox({ part, afterHref }) {
  const session = useSession()
  const list = partOf(part)
  const pos = Math.min(session?.pos?.[part] ?? 0, list.length)

  useEffect(() => {
    flushQueue()
  }, [])

  const start = (name) => setSession({ name, id: uuid(), pos: { inainte: 0, dupa: 0 }, answers: {}, ran: {}, started: {} })

  const restart = () => {
    if (window.confirm('Începi de la capăt, cu alt nume? Răspunsurile deja trimise rămân înregistrate.')) setSession(null)
  }

  const goTo = (i) => setSession((s) => ({ ...s, pos: { ...s.pos, [part]: i } }))
  const patch = (key, cid, value) => setSession((s) => ({ ...s, [key]: { ...s[key], [cid]: value } }))
  const current = list[pos]

  return (
    <div className="overflow-clip rounded-[26px] border border-line bg-surface shadow-panel">
      {session ? (
        <>
          <SessionBar session={session} list={list} pos={pos} onGo={goTo} onRestart={restart} />
          {current ? (
            <ChallengeView
              key={current.id}
              challenge={current}
              session={session}
              saved={session.answers[current.id]}
              ranChain={session.ran?.[current.id]}
              onStartTiming={() => !session.started?.[current.id] && patch('started', current.id, Date.now())}
              onRan={(chain) => patch('ran', current.id, chain)}
              onSaved={(entry) => patch('answers', current.id, entry)}
              onNext={() => goTo(pos + 1)}
              last={pos === list.length - 1}
            />
          ) : (
            <Summary part={part} session={session} onRestart={restart} onGo={goTo} afterHref={afterHref} />
          )}
        </>
      ) : (
        <StartCard part={part} onStart={start} />
      )}
    </div>
  )
}

/* ───────────── Start ───────────── */

function StartCard({ part, onStart }) {
  const [name, setName] = useState('')
  const ok = name.trim().length >= 2
  const first = part === 'inainte'

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        if (ok) onStart(name.trim())
      }}
      className="grid gap-10 p-6 md:p-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14"
    >
      <div>
        <h3 className="font-display text-[clamp(1.6rem,2.6vw,2.2rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
          {first ? 'Construiește procesul. Vezi ce iese.' : 'Ultimele două exerciții'}
        </h3>
        <p className="mt-4 max-w-[56ch] text-[15.5px] leading-[1.7] text-ink-2">
          {first
            ? 'Primul din trei exerciții, înainte de demo-uri. Ai 15 pași posibili: alegi 5 și îi lipești în ordinea în care i-ai face. Apoi rulezi procesul și vezi exact ce produce, inclusiv unde greșește sau pierde timp.'
            : 'Unul pe datele agenției, unul pentru un client nou. Dacă ai făcut primul exercițiu pe alt dispozitiv, scrie același nume, ca rezultatele să poată fi comparate.'}
        </p>
        <ol className="mt-7 space-y-3 text-[14px] text-ink-2">
          {[
            'Click pe un bloc ca să-l adaugi în proces.',
            'Trage blocurile din proces ca să le schimbi ordinea.',
            'Rulează, răspunde la o întrebare și trimite. Primul răspuns e cel înregistrat.',
          ].map((t, i) => (
            <li key={i} className="grid grid-cols-[26px_minmax(0,1fr)] gap-3">
              <span className="grid size-[26px] place-items-center rounded-full border border-line-strong text-[12px] font-semibold tabular-nums text-ink-2">
                {i + 1}
              </span>
              <span className="pt-[3px]">{t}</span>
            </li>
          ))}
        </ol>
        <div className="mt-8 flex flex-wrap gap-2" aria-hidden="true">
          {Object.values(CATS).map((c) => (
            <span key={c.label} className="rounded-[7px] px-2.5 py-1 text-[12px] font-medium text-white" style={{ background: c.bg }}>
              {c.label}
            </span>
          ))}
        </div>
      </div>

      <div className="self-start rounded-[20px] border border-line bg-raw p-6">
        <label className="block text-[14px] font-semibold text-ink" htmlFor={`sb-name-${part}`}>
          Numele tău
        </label>
        <input
          id={`sb-name-${part}`}
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={80}
          autoComplete="name"
          placeholder="Prenume și nume"
          className="mt-2 w-full rounded-xl border border-line-strong bg-surface px-4 py-3 text-[15px] text-ink outline-none transition-colors placeholder:text-muted focus:border-accent"
        />
        <p className="mt-5 text-[12.5px] leading-relaxed text-muted">
          Numele se folosește doar ca să comparăm rezultatele de dinainte și de după demo-uri. Răspunsurile se salvează în baza de date a organizatorului.
        </p>
        <button
          type="submit"
          disabled={!ok}
          className="mt-6 w-full rounded-full bg-ink px-5 py-3 text-[14.5px] font-medium text-white shadow-lift transition-[background-color,opacity] hover:bg-[#262f45] disabled:opacity-40"
        >
          {first ? 'Începe primul exercițiu' : 'Începe exercițiile'}
        </button>
      </div>
    </form>
  )
}

/* ───────────── Bara sesiunii ───────────── */

function SessionBar({ session, list, pos, onGo, onRestart }) {
  const allDone = list.every((c) => session.answers[c.id])
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
      <nav aria-label="Exerciții" className="no-scrollbar -mx-1 flex min-w-0 gap-1 overflow-x-auto px-1">
        {list.map((c, i) => {
          const done = session.answers[c.id]
          const current = pos === i
          const reachable = done || i <= pos
          return (
            <button
              key={c.id}
              type="button"
              disabled={!reachable}
              onClick={() => onGo(i)}
              aria-current={current ? 'step' : undefined}
              className={`flex shrink-0 items-center gap-2 rounded-full px-3 py-1.5 text-[13px] transition-colors ${
                current ? 'bg-ink text-white' : reachable ? 'text-ink-2 hover:bg-paper' : 'text-muted/60'
              }`}
            >
              <span
                className={`grid size-[18px] place-items-center rounded-full text-[10.5px] font-semibold tabular-nums ${
                  done ? 'bg-keep text-white' : current ? 'bg-white/20' : 'border border-line-strong'
                }`}
              >
                {done ? '✓' : CHALLENGES.indexOf(c) + 1}
              </span>
              {c.short}
            </button>
          )
        })}
        <button
          type="button"
          disabled={!allDone}
          onClick={() => onGo(list.length)}
          className={`shrink-0 rounded-full px-3 py-1.5 text-[13px] transition-colors disabled:text-muted/60 ${
            pos === list.length ? 'bg-ink text-white' : 'text-ink-2 hover:bg-paper'
          }`}
        >
          Rezultat
        </button>
      </nav>
      <div className="flex items-center gap-3 text-[13px]">
        <span className="font-medium text-ink">{session.name}</span>
        <button type="button" onClick={onRestart} className="rounded-full px-2.5 py-1 text-muted underline-offset-4 hover:text-ink hover:underline">
          Alt nume
        </button>
      </div>
    </div>
  )
}

/* ───────────── Blocuri ───────────── */

function Block({ block, notch, children, className = '', style }) {
  const c = CATS[block.cat]
  return (
    <div
      className={`relative rounded-[9px] px-3.5 pb-[11px] pt-[13px] text-[13px] font-medium leading-snug text-white ${className}`}
      style={{ background: c.bg, ...style }}
    >
      <span aria-hidden="true" className="absolute left-4 top-0 h-[6px] w-6 rounded-b-[5px]" style={{ background: notch }} />
      <span aria-hidden="true" className="absolute -bottom-[6px] left-4 z-10 h-[6px] w-6 rounded-b-[5px]" style={{ background: c.bg }} />
      {children}
    </div>
  )
}

function StatusPill({ status }) {
  const s = STATUS[status]
  return (
    <span className={`shrink-0 rounded-full bg-white px-2 py-0.5 text-[11px] font-semibold leading-none ${s.cls}`}>{s.label}</span>
  )
}

function Hat({ children }) {
  return (
    <div className="relative z-20 rounded-b-[9px] rounded-t-[16px] bg-ink px-3.5 pb-[11px] pt-3 text-[13px] font-semibold text-white">
      <span aria-hidden="true" className="absolute -bottom-[6px] left-4 z-10 h-[6px] w-6 rounded-b-[5px] bg-ink" />
      {children}
    </div>
  )
}

/* ───────────── O provocare ───────────── */

function ChallengeView({ challenge, session, saved, ranChain, onStartTiming, onRan, onSaved, onNext, last }) {
  const number = CHALLENGES.indexOf(challenge) + 1
  const reduce = useReducedMotion()
  const [chain, setChain] = useState(saved?.chain ?? ranChain ?? [])
  // Un proces rulat rămâne rulat și după reîncărcarea paginii: primul rezultat e cel care contează.
  const [stage, setStage] = useState(saved ? 'submitted' : ranChain ? 'ran' : 'build') // build → running → ran → submitted
  const [active, setActive] = useState(-1)
  const [choice, setChoice] = useState(saved?.choice ?? null)
  const [saving, setSaving] = useState(false)
  const [saveStatus, setSaveStatus] = useState(saved?.status ?? null)
  const timers = useRef([])
  const resultRef = useRef(null)
  const palette = useMemo(() => paletteOrder(challenge), [challenge])
  const result = useMemo(() => (chain.length === 5 ? evaluate(challenge, chain) : null), [challenge, chain])
  const locked = stage !== 'build'
  const shown = stage === 'ran' || stage === 'submitted'

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const add = (id) => {
    if (locked || chain.length >= 5 || chain.includes(id)) return
    // Timpul se măsoară de la primul bloc ales, nu de la încărcarea paginii.
    onStartTiming()
    setChain((c) => [...c, id])
  }
  const remove = (id) => !locked && setChain((c) => c.filter((x) => x !== id))

  const run = () => {
    onRan(chain)
    setStage('running')
    const step = reduce ? 0 : 380
    for (let i = 0; i < 5; i++) timers.current.push(setTimeout(() => setActive(i), 150 + i * step))
    timers.current.push(
      setTimeout(() => {
        setActive(-1)
        setStage('ran')
        setTimeout(() => resultRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }), 60)
      }, 150 + 5 * step + 350),
    )
  }

  const submit = async () => {
    if (choice === null || !result) return
    setSaving(true)
    const correct = choice === challenge.followup.correct
    const started = session.started?.[challenge.id] ?? Date.now()
    const status = await saveAnswer({
      participant_name: session.name,
      phase: challenge.part,
      session_id: session.id,
      challenge_id: challenge.id,
      chain,
      score: result.score,
      core_ok: result.coreOk,
      harmful: result.harmful,
      wasteful: result.wasteful,
      followup_choice: choice,
      followup_correct: correct,
      duration_seconds: Math.min(86400, Math.max(0, Math.round((Date.now() - started) / 1000))),
    })
    setSaving(false)
    setSaveStatus(status)
    setStage('submitted')
    onSaved({ chain, choice, score: result.score, correct, status })
  }

  const slotStatus = (i) => (shown && result ? result.slots[i]?.status : null)

  return (
    <div>
      <div className="grid gap-px bg-line lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1fr)_minmax(0,1fr)]">
        {/* sarcina și datele */}
        <section className="min-w-0 bg-surface p-5 sm:p-6">
          <div className="text-[12.5px] text-muted">
            Exercițiul {number} din {CHALLENGES.length}
            {challenge.isNew && (
              <span className="ml-2 rounded-full bg-accent-soft px-2 py-0.5 text-[11.5px] font-medium text-accent">Client nou, fictiv</span>
            )}
          </div>
          <h3 className="mt-1 font-display text-[22px] font-semibold leading-[1.15] tracking-[-0.02em] text-ink">{challenge.title}</h3>
          <p className="mt-3 text-[14px] leading-[1.65] text-ink-2">{challenge.brief}</p>
          <div className="mt-5 text-[13px] font-semibold text-ink">Datele</div>
          <div className="mt-2 max-h-[440px] overflow-auto rounded-xl border border-line bg-raw">
            <DataPanel kind={challenge.data.kind} />
          </div>
        </section>

        {/* blocurile disponibile */}
        <section className="min-w-0 bg-raw p-5 sm:p-6">
          <header className="mb-4 flex items-baseline justify-between gap-3">
            <h4 className="text-[15px] font-semibold text-ink">Pași posibili</h4>
            <span className="text-[12.5px] text-muted">alege 5 din 15</span>
          </header>
          <ul className="space-y-[9px]">
            {palette.map((b) => {
              const used = chain.includes(b.id)
              const full = chain.length >= 5
              return (
                <li key={b.id}>
                  <button
                    type="button"
                    onClick={() => add(b.id)}
                    disabled={locked || used || full}
                    className="block w-full text-left transition-[opacity,transform] enabled:hover:-translate-y-px enabled:active:scale-[0.99] disabled:cursor-default"
                    style={{ opacity: used ? 0.28 : locked || full ? 0.6 : 1 }}
                    aria-label={`Adaugă: ${b.label}`}
                  >
                    <Block block={b} notch="#F7F7F4">
                      <span className="flex items-start justify-between gap-3">
                        <span>{b.label}</span>
                        <span className="shrink-0 pt-px text-[11px] font-normal text-white/70">{CATS[b.cat].label}</span>
                      </span>
                    </Block>
                  </button>
                </li>
              )
            })}
          </ul>
        </section>

        {/* procesul participantului */}
        <section className="min-w-0 bg-surface p-5 sm:p-6">
          <header className="mb-4 flex items-baseline justify-between gap-3">
            <h4 className="text-[15px] font-semibold text-ink">Procesul tău</h4>
            <span className="text-[12.5px] tabular-nums text-muted">{chain.length} din 5 pași</span>
          </header>

          <div className="lg:sticky lg:top-24">
            <Hat>Când primești sarcina</Hat>
            {locked ? (
              <ol>
                {chain.map((id, i) => (
                  <ChainItem key={id} block={challenge.blocks.find((b) => b.id === id)} i={i} active={active === i} status={slotStatus(i)} />
                ))}
              </ol>
            ) : (
              <Reorder.Group as="ol" axis="y" values={chain} onReorder={setChain}>
                {chain.map((id, i) => (
                  <Reorder.Item
                    key={id}
                    value={id}
                    as="li"
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileDrag={{ scale: 1.02, zIndex: 40, boxShadow: '0 12px 28px -12px rgba(27,34,51,.45)' }}
                    className="relative cursor-grab touch-none active:cursor-grabbing"
                    style={{ zIndex: 10 - i }}
                  >
                    <Block block={challenge.blocks.find((b) => b.id === id)} notch="#FFFFFF">
                      <span className="flex items-start gap-3">
                        <span className="pt-px text-[11.5px] font-semibold tabular-nums text-white/70">{i + 1}</span>
                        <span className="flex-1">{challenge.blocks.find((b) => b.id === id).label}</span>
                        <button
                          type="button"
                          onPointerDown={(e) => e.stopPropagation()}
                          onClick={() => remove(id)}
                          className="-mr-1 -mt-0.5 grid size-6 shrink-0 place-items-center rounded-full text-white/75 hover:bg-white/15 hover:text-white"
                          aria-label="Scoate pasul"
                        >
                          <svg viewBox="0 0 12 12" className="size-3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                            <path d="M3 3l6 6M9 3l-6 6" />
                          </svg>
                        </button>
                      </span>
                    </Block>
                  </Reorder.Item>
                ))}
              </Reorder.Group>
            )}

            {Array.from({ length: 5 - chain.length }).map((_, k) => (
              <div
                key={k}
                className="mt-[9px] flex h-[44px] items-center rounded-[9px] border border-dashed border-line-strong px-3.5 text-[12.5px] text-muted"
              >
                Pasul {chain.length + k + 1}
                {k === 0 && <span className="hidden sm:inline">: alege un bloc din stânga</span>}
              </div>
            ))}

            <div className="mt-6 flex items-center gap-4">
              {stage === 'build' || stage === 'running' ? (
                <button
                  type="button"
                  onClick={run}
                  disabled={chain.length < 5 || stage === 'running'}
                  className="inline-flex items-center gap-2 rounded-full bg-ink py-2.5 pl-4 pr-5 text-[14px] font-medium text-white shadow-lift transition-[background-color,opacity] hover:bg-[#262f45] disabled:opacity-40"
                >
                  <svg viewBox="0 0 16 16" className="size-3.5" fill="currentColor" aria-hidden="true">
                    <path d="M4.5 2.9v10.2c0 .6.66.97 1.17.65l8.1-5.1a.77.77 0 0 0 0-1.3l-8.1-5.1A.77.77 0 0 0 4.5 2.9Z" />
                  </svg>
                  {stage === 'running' ? 'Rulează…' : 'Rulează procesul'}
                </button>
              ) : (
                <span className="text-[13px] text-ink-2">Procesul a rulat. Rezultatul e mai jos.</span>
              )}
              {stage === 'running' && <ClaudeOrb phase="thinking" size={34} />}
            </div>
            {stage === 'build' && chain.length === 5 && (
              <p className="mt-3 text-[12.5px] text-muted">Poți rula o singură dată. Verifică ordinea înainte.</p>
            )}
          </div>
        </section>
      </div>

      <AnimatePresence>
        {shown && result && (
          <motion.div
            ref={resultRef}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="scroll-mt-28 border-t border-line"
          >
            <Result
              challenge={challenge}
              result={result}
              choice={choice}
              setChoice={setChoice}
              submitted={stage === 'submitted'}
              saving={saving}
              saveStatus={saveStatus}
              onSubmit={submit}
              onNext={onNext}
              last={last}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function ChainItem({ block, i, active, status }) {
  return (
    <motion.li
      className="relative"
      style={{ zIndex: 10 - i }}
      animate={{ scale: active ? 1.025 : 1 }}
      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
    >
      <Block
        block={block}
        notch="#FFFFFF"
        style={{ boxShadow: active ? '0 0 0 3px rgba(79,91,232,.35)' : undefined }}
        className={status === 'harm' || status === 'waste' ? 'opacity-90' : ''}
      >
        <span className="flex items-start gap-3">
          <span className="pt-px text-[11.5px] font-semibold tabular-nums text-white/70">{i + 1}</span>
          <span className="flex-1">{block.label}</span>
          {status && <StatusPill status={status} />}
        </span>
      </Block>
    </motion.li>
  )
}

/* ───────────── Rezultatul ───────────── */

const LINE_ICON = {
  ok: (
    <span className="grid size-5 shrink-0 place-items-center rounded-full bg-keep text-white">
      <svg viewBox="0 0 16 16" className="size-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3.5 8.5l3 3 6-7" />
      </svg>
    </span>
  ),
  order: <span className="grid size-5 shrink-0 place-items-center rounded-full bg-check text-[12px] font-bold text-white">!</span>,
  waste: <span className="grid size-5 shrink-0 place-items-center rounded-full bg-check text-[12px] font-bold text-white">~</span>,
  harm: <span className="grid size-5 shrink-0 place-items-center rounded-full bg-drop text-[12px] font-bold text-white">×</span>,
  missing: <span className="size-5 shrink-0 rounded-full border-2 border-dashed border-drop/70" />,
}

function Result({ challenge, result, choice, setChoice, submitted, saving, saveStatus, onSubmit, onNext, last }) {
  const f = challenge.followup
  return (
    <div className="grid gap-px bg-line lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]">
      <section className="min-w-0 bg-surface p-5 sm:p-7">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-[12.5px] text-muted">Ce a produs procesul tău</div>
            <h4 className="mt-1 font-display text-[22px] font-semibold tracking-[-0.02em] text-ink">{challenge.outputTitle}</h4>
          </div>
          <div className="text-right">
            <div className="font-display text-[40px] font-semibold leading-none tracking-[-0.03em] tabular-nums text-ink">
              {result.score}
              <span className="text-[18px] font-medium text-muted"> / 100</span>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2 text-[12.5px]">
          <Chip tone="keep">{result.coreOk} {result.coreOk === 1 ? 'pas corect' : 'pași corecți'}</Chip>
          {result.coreOrder > 0 && <Chip tone="check">{result.coreOrder} în ordine greșită</Chip>}
          {result.wasteful > 0 && <Chip tone="check">{result.wasteful} {result.wasteful === 1 ? 'ineficient' : 'ineficienți'}</Chip>}
          {result.harmful > 0 && <Chip tone="drop">{result.harmful} care strică rezultatul</Chip>}
          {result.manual > 0 && <Chip tone="neutral">{result.manual} {result.manual === 1 ? 'manual' : 'manuali'}</Chip>}
        </div>

        <ul className="mt-6 space-y-2.5">
          {result.lines.map((l, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.08 * i, duration: 0.35, ease: EASE }}
              className={`grid grid-cols-[20px_minmax(0,1fr)] gap-3 rounded-xl px-3.5 py-3 ${
                l.tone === 'ok'
                  ? 'bg-keep-soft/60'
                  : l.tone === 'harm' || l.tone === 'missing'
                    ? 'bg-drop-soft/70'
                    : 'bg-check-soft/70'
              }`}
            >
              {LINE_ICON[l.tone]}
              <div className="min-w-0">
                <div className="text-[14px] leading-snug text-ink">{l.text}</div>
                {l.tone !== 'ok' && (
                  <div className="mt-1 text-[12.5px] text-ink-2">
                    <span className={`font-semibold ${STATUS[l.tone].cls}`}>{STATUS[l.tone].label}:</span> {l.label}
                  </div>
                )}
              </div>
            </motion.li>
          ))}
        </ul>

        {result.slots.some((s) => s.status === 'order') && (
          <div className="mt-5 rounded-xl border border-line p-4 text-[13px] leading-relaxed text-ink-2">
            <div className="font-semibold text-ink">De ce ordinea contează</div>
            <ul className="mt-1.5 space-y-1">
              {result.slots.map((s, i) =>
                s.status === 'order' ? (
                  <li key={s.id}>
                    Pasul {i + 1}, „{s.block.label}”: {s.note}
                  </li>
                ) : null,
              )}
            </ul>
          </div>
        )}

        {submitted && <Comparison challenge={challenge} result={result} />}
      </section>

      <section className="min-w-0 bg-raw p-5 sm:p-7">
        <div className="lg:sticky lg:top-24">
          <div className="text-[12.5px] text-muted">Întrebare</div>
          <h4 className="mt-1 text-[16px] font-semibold leading-snug text-ink">{f.question}</h4>
          <div className="mt-4 space-y-2" role="radiogroup" aria-label={f.question}>
            {f.options.map((o, i) => {
              const picked = choice === i
              const isRight = submitted && i === f.correct
              const isWrong = submitted && picked && i !== f.correct
              return (
                <button
                  key={i}
                  type="button"
                  role="radio"
                  aria-checked={picked}
                  disabled={submitted}
                  onClick={() => setChoice(i)}
                  className={`grid w-full grid-cols-[18px_minmax(0,1fr)] items-start gap-3 rounded-xl border px-3.5 py-3 text-left text-[14px] leading-snug transition-colors ${
                    isRight
                      ? 'border-keep/40 bg-keep-soft text-ink'
                      : isWrong
                        ? 'border-drop/40 bg-drop-soft text-ink'
                        : picked
                          ? 'border-ink bg-surface text-ink'
                          : 'border-line bg-surface text-ink-2 enabled:hover:border-line-strong'
                  }`}
                >
                  <span className={`mt-px grid size-[18px] place-items-center rounded-full border-2 ${picked ? 'border-ink' : 'border-line-strong'}`}>
                    {picked && <span className="size-2 rounded-full bg-ink" />}
                  </span>
                  <span>{o}</span>
                </button>
              )
            })}
          </div>

          {submitted ? (
            <div className="mt-5 space-y-4">
              <p className="text-[13.5px] leading-relaxed text-ink-2">
                <span className="font-semibold text-ink">{choice === f.correct ? 'Corect.' : 'Nu chiar.'}</span> {f.explain}
              </p>
              <p className="flex items-center gap-2 text-[12.5px] text-muted">
                <span className={`size-2 rounded-full ${saveStatus === 'queued' ? 'bg-check' : 'bg-keep'}`} />
                {saveStatus === 'queued' ? 'Salvat local. Se trimite când revine conexiunea.' : 'Răspuns înregistrat.'}
              </p>
              <button
                type="button"
                onClick={onNext}
                className="w-full rounded-full bg-ink px-5 py-3 text-[14px] font-medium text-white shadow-lift transition-colors hover:bg-[#262f45]"
              >
                {last ? 'Vezi rezultatul final' : 'Exercițiul următor'}
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onSubmit}
              disabled={choice === null || saving}
              className="mt-5 w-full rounded-full bg-ink px-5 py-3 text-[14px] font-medium text-white shadow-lift transition-[background-color,opacity] hover:bg-[#262f45] disabled:opacity-40"
            >
              {saving ? 'Se trimite…' : 'Trimite răspunsul'}
            </button>
          )}
        </div>
      </section>
    </div>
  )
}

function Chip({ tone, children }) {
  const cls = {
    keep: 'bg-keep-soft text-keep',
    check: 'bg-check-soft text-check',
    drop: 'bg-drop-soft text-drop',
    neutral: 'bg-paper text-ink-2',
  }[tone]
  return <span className={`rounded-full px-2.5 py-1 font-medium ${cls}`}>{children}</span>
}

function Comparison({ challenge, result }) {
  const right = solution(challenge)
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: EASE }} className="mt-8 border-t border-line pt-6">
      <h5 className="text-[15px] font-semibold text-ink">Procesul tău, comparat cu cel corect</h5>
      <div className="mt-4 grid gap-6 sm:grid-cols-2">
        <MiniStack title="Procesul tău" items={result.slots.map((s) => ({ block: s.block, status: s.status }))} />
        <MiniStack title="Procesul corect" items={right.map((b) => ({ block: b, status: null }))} />
      </div>
      {result.missing.length > 0 && (
        <p className="mt-4 text-[13px] leading-relaxed text-ink-2">
          <span className="font-semibold text-ink">Ți-au lipsit:</span> {result.missing.map((b) => `„${b.label}”`).join(', ')}.
        </p>
      )}
    </motion.div>
  )
}

function MiniStack({ title, items }) {
  return (
    <div>
      <div className="mb-2 text-[12.5px] text-muted">{title}</div>
      <Hat>Când primești sarcina</Hat>
      <ol>
        {items.map((it, i) => (
          <li key={it.block.id} className="relative" style={{ zIndex: 10 - i }}>
            <Block block={it.block} notch="#FFFFFF" className="text-[12.5px]">
              <span className="flex items-start gap-2.5">
                <span className="pt-px text-[11px] font-semibold tabular-nums text-white/70">{i + 1}</span>
                <span className="flex-1">{it.block.label}</span>
                {it.status && <StatusPill status={it.status} />}
              </span>
            </Block>
          </li>
        ))}
      </ol>
    </div>
  )
}

/* ───────────── Rezumat ───────────── */

function Summary({ part, session, onRestart, onGo, afterHref }) {
  const [pending, setPending] = useState(pendingCount())
  const [retrying, setRetrying] = useState(false)
  const list = partOf(part)
  const avg = (cs) => {
    const done = cs.filter((c) => session.answers[c.id])
    return done.length ? Math.round(done.reduce((sum, c) => sum + session.answers[c.id].score, 0) / done.length) : null
  }
  const before = avg(partOf('inainte'))
  const after = avg(partOf('dupa'))

  const retry = async () => {
    setRetrying(true)
    setPending(await flushQueue())
    setRetrying(false)
  }

  return (
    <div className="grid gap-10 p-6 md:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
      <div>
        <div className="text-[13px] text-muted">{session.name}</div>
        {part === 'inainte' ? (
          <>
            <h4 className="mt-2 font-display text-[clamp(1.6rem,2.6vw,2.2rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-ink">
              Primul exercițiu e gata.
            </h4>
            <p className="mt-3 max-w-[48ch] text-[15px] leading-relaxed text-ink-2">
              Scorul tău: <span className="font-semibold tabular-nums text-ink">{before ?? 0} / 100</span>. Urmează demo-urile. Ultimele două exerciții sunt la finalul paginii.
            </p>
            {afterHref && (
              <a
                href={afterHref}
                className="mt-6 inline-flex rounded-full bg-ink px-5 py-3 text-[14px] font-medium text-white shadow-lift transition-colors hover:bg-[#262f45]"
              >
                Mergi la primul demo
              </a>
            )}
          </>
        ) : (
          <>
            <div className="mt-4 grid max-w-[360px] grid-cols-2 gap-6">
              {[
                ['Înainte de demo-uri', before],
                ['După demo-uri', after],
              ].map(([label, v]) => (
                <div key={label}>
                  <div className="font-display text-[52px] font-semibold leading-none tracking-[-0.04em] tabular-nums text-ink">
                    {v ?? '–'}
                  </div>
                  <div className="mt-2 text-[13px] text-muted">{label}, scor din 100</div>
                </div>
              ))}
            </div>
            <p className="mt-6 max-w-[48ch] text-[14px] leading-relaxed text-ink-2">
              Mulțumim. Rezultatele tale intră în statistica grupului, fără nume.
            </p>
          </>
        )}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          {pending > 0 ? (
            <button type="button" onClick={retry} disabled={retrying} className="text-[13px] text-check underline underline-offset-4">
              {retrying ? 'Se trimite…' : `${pending} răspunsuri așteaptă conexiunea. Trimite acum`}
            </button>
          ) : (
            <span className="flex items-center gap-2 text-[13px] text-muted">
              <span className="size-2 rounded-full bg-keep" />
              Răspunsurile sunt înregistrate.
            </span>
          )}
          <button type="button" onClick={onRestart} className="text-[13px] text-muted underline-offset-4 hover:text-ink hover:underline">
            Alt nume
          </button>
        </div>
      </div>

      <ol className="divide-y divide-line self-start rounded-[20px] border border-line">
        {(part === 'inainte' ? list : CHALLENGES).map((c) => {
          const a = session.answers[c.id]
          const inPart = c.part === part
          return (
            <li key={c.id}>
              <button
                type="button"
                disabled={!inPart}
                onClick={() => onGo(list.indexOf(c))}
                className="grid w-full grid-cols-[26px_minmax(0,1fr)_auto] items-center gap-4 px-5 py-4 text-left enabled:hover:bg-paper"
              >
                <span className="text-[13px] font-semibold tabular-nums text-muted">{CHALLENGES.indexOf(c) + 1}</span>
                <span className="min-w-0">
                  <span className="block truncate text-[14.5px] font-medium text-ink">{c.title}</span>
                  <span className="text-[12.5px] text-muted">
                    {PARTS[c.part].label}
                    {a ? `, întrebarea: ${a.correct ? 'corect' : 'greșit'}` : ', nefăcut'}
                  </span>
                </span>
                <span className="text-right">
                  <span className="font-display text-[22px] font-semibold tabular-nums text-ink">{a?.score ?? '–'}</span>
                  <span className="mt-1.5 block h-1.5 w-20 overflow-hidden rounded-full bg-line">
                    <span className="block h-full rounded-full bg-accent" style={{ width: `${a?.score ?? 0}%` }} />
                  </span>
                </span>
              </button>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

/* ───────────── Datele fiecărei provocări ───────────── */

function DataPanel({ kind }) {
  const { MENTIONS } = CHALLENGE_DATA
  const row = 'border-b border-line/80 px-3.5 py-2 last:border-b-0'

  if (kind === 'mentions')
    return (
      <ul>
        <li className={`${row} flex justify-between text-[12px] text-muted`}>
          <span>12 mențiuni, 1–15 oct 2026</span>
          <span className="tabular-nums">22.215 vizualizări raportate</span>
        </li>
        {MENTIONS.map((m) => (
          <li key={m.id} className={`${row} grid grid-cols-[38px_minmax(0,1fr)] gap-2 text-[12.5px]`}>
            <span className="tabular-nums text-muted">{m.date}</span>
            <span className="min-w-0">
              <span className="block truncate font-medium text-ink">{m.source}</span>
              <span className="block truncate text-ink-2">{m.title}</span>
            </span>
          </li>
        ))}
      </ul>
    )

  if (kind === 'socialinsider') {
    const { SI_POSTS, SI_CLAIMS, CONTRACT_KPI } = CHALLENGE_DATA
    return (
      <div className="text-[12.5px]">
        <div className={`${row} text-muted`}>Rezumatul raportului Socialinsider</div>
        {SI_CLAIMS.map(([k, v]) => (
          <div key={k} className={`${row} flex justify-between gap-3`}>
            <span className="text-ink-2">{k}</span>
            <span className="text-right font-semibold tabular-nums text-ink">{v}</span>
          </div>
        ))}
        <div className={`${row} mt-2 border-t border-line text-muted`}>Date pe postare, din Socialinsider</div>
        <div className={`${row} grid grid-cols-[minmax(0,1fr)_repeat(4,auto)] gap-x-3 text-[11.5px] text-muted`}>
          <span>Postare</span>
          <span className="text-right">Reach</span>
          <span className="text-right">Reacții +/−</span>
          <span className="text-right">Com.</span>
          <span className="text-right">Dist.</span>
        </div>
        {SI_POSTS.map((p) => (
          <div key={p.post} className={`${row} grid grid-cols-[minmax(0,1fr)_repeat(4,auto)] gap-x-3 tabular-nums`}>
            <span className="truncate text-ink-2">{p.post}</span>
            <span className="text-right font-semibold text-ink">{fmt(p.reach)}</span>
            <span className="text-right text-ink">
              {p.pos} / {p.neg}
            </span>
            <span className="text-right text-ink">{p.comments}</span>
            <span className="text-right text-ink">{p.shares}</span>
          </div>
        ))}
        <div className={`${row} mt-2 border-t border-line text-muted`}>KPI din contract</div>
        {CONTRACT_KPI.map(([k, v]) => (
          <div key={k} className={`${row} flex justify-between gap-3`}>
            <span className="text-ink-2">{k}</span>
            <span className="text-right font-semibold text-ink">{v}</span>
          </div>
        ))}
      </div>
    )
  }

  const { NEW_CLIENT } = CHALLENGE_DATA
  if (kind === 'newclient') {
    const total = NEW_CLIENT.orders.reduce((sum, [, n]) => sum + n, 0)
    return (
      <div className="text-[12.5px]">
        <div className={`${row}`}>
          <div className="font-semibold text-ink">{NEW_CLIENT.name}</div>
          <div className="text-ink-2">{NEW_CLIENT.about}</div>
          <div className="mt-1 text-[11.5px] text-muted">Client fictiv, creat pentru exercițiu.</div>
        </div>
        <div className={`${row} text-muted`}>Din brief</div>
        {NEW_CLIENT.brief.map(([k, v]) => (
          <div key={k} className={`${row} flex justify-between gap-3`}>
            <span className="text-ink-2">{k}</span>
            <span className="text-right font-semibold text-ink">{v}</span>
          </div>
        ))}
        <div className={`${row} text-muted`}>Canalele de azi</div>
        {NEW_CLIENT.channels.map(([k, v]) => (
          <div key={k} className={`${row} flex justify-between gap-3`}>
            <span className="text-ink-2">{k}</span>
            <span className="text-right font-semibold text-ink">{v}</span>
          </div>
        ))}
        <div className={`${row} text-muted`}>Comenzi pe lună, după sursă</div>
        {NEW_CLIENT.orders.map(([k, n]) => (
          <div key={k} className={`${row} flex justify-between gap-3`}>
            <span className="text-ink-2">{k}</span>
            <span className="text-right font-semibold tabular-nums text-ink">{n}</span>
          </div>
        ))}
        <div className={`${row} flex justify-between gap-3`}>
          <span className="text-ink-2">Total</span>
          <span className="text-right font-semibold tabular-nums text-ink">{total}</span>
        </div>
      </div>
    )
  }
  return null
}
