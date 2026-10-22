import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Transformation from '../components/Transformation'
import { CountUp, Tag } from '../components/ui'
import { LISTENING, MENTIONS, MONITORING, OWN_COMMENTS } from '../data'
import { EASE, fmt } from '../lib'

const DECISION = {
  keep: { tone: 'keep', label: 'Păstrat' },
  check: { tone: 'check', label: 'De verificat' },
  drop: { tone: 'drop', label: 'Eliminat' },
}

// Evidențiază cuvântul-cheie care a declanșat potrivirea în monitorizare.
function Matched({ text }) {
  return text.split(/(adama)/i).map((p, i) =>
    /^adama$/i.test(p) ? (
      <mark key={i} className="rounded-[3px] bg-[#FDF0B6] px-[2px] text-ink">
        {p}
      </mark>
    ) : (
      p
    ),
  )
}

// Ce face Claude în fundal, pentru banda „În culise”
const TRACE = [
  { phase: 'gathering', app: 'monitor', text: 'Deschide exportul de monitorizare: 12 rezultate pentru „Adama”' },
  { phase: 'gathering', app: 'monitor', text: 'Citește sursa și titlul fiecărei mențiuni' },
  { phase: 'gathering', app: 'facebook', text: 'Citește cele 5 comentarii la postările proprii' },
  { phase: 'thinking', app: 'think', text: '„Adama Traoré” e fotbalist, nu compania' },
  { phase: 'thinking', app: 'think', text: '„Adama i Evu” e sârbă: Adam și Eva' },
  { phase: 'thinking', app: 'think', text: 'Terenurile scoase la vânzare: nu știu dacă ADAMA e creditorul, deci la echipă' },
  { phase: 'thinking', app: 'think', text: 'Două comentarii întreabă unde se găsește KALIF: temă recurentă' },
  { phase: 'building', app: 'sheets', text: 'Scrie decizia și motivul pe fiecare rând' },
  { phase: 'building', app: 'check', text: 'Recalculează vizualizările doar pe mențiunile sigure' },
  { phase: 'building', app: 'check', text: 'Marchează 4 comentarii la care trebuie răspuns, unul prioritar' },
  { phase: 'done', app: 'check', text: '3 mențiuni neclare așteaptă decizia echipei' },
]

const SOURCES = MENTIONS.length + OWN_COMMENTS.length

export default function Demo1Monitoring() {
  return (
    <Transformation
      inputTitle="Mențiuni și comentarii"
      inputMeta={`12 rezultate pentru „ADAMA”, ${fmt(MONITORING.total)} vizualizări`}
      outputTitle="Monitorizare filtrată"
      outputMeta="decizie și motiv pentru fiecare"
      thinking={[
        'Citesc cele 12 mențiuni',
        'Verific despre care „Adama” e vorba',
        'Separ zgomotul de mențiunile reale',
        'Citesc comentariile de pe pagină',
        'Recalculez vizualizările',
      ]}
      building="Clasific mențiunile"
      sourceCount={SOURCES}
      sourceNoun="mențiuni și comentarii"
      gatherEvery={110}
      stepCount={MENTIONS.length + 2}
      stepDelays={[...MENTIONS.map(() => 360), 800, 900]}
      trace={TRACE}
      renderInput={(ctx) => <RawMentions ctx={ctx} />}
      renderOutput={(ctx) => <Filtered ctx={ctx} />}
    />
  )
}

function RawMentions({ ctx }) {
  return (
    <div className="space-y-4">
      <Mentions ctx={ctx} />
      <div>
        <div className="mb-2 text-[12.5px] text-muted">Comentarii la postările ADAMA</div>
        <ol className="divide-y divide-line/80 overflow-hidden rounded-2xl border border-line bg-surface">
          {OWN_COMMENTS.map((c, j) => {
            const i = MENTIONS.length + j
            return (
              <motion.li
                key={c.id}
                ref={ctx.source(i)}
                animate={{ opacity: ctx.processed > i ? 0.38 : 1 }}
                transition={{ duration: 0.45 }}
                className="grid grid-cols-[52px_minmax(0,1fr)] gap-2.5 px-3.5 py-[9px]"
              >
                <span className="pt-px text-[12px] text-muted">{c.post}</span>
                <span className="text-[13px] leading-snug text-ink-2">{c.text}</span>
              </motion.li>
            )
          })}
        </ol>
      </div>
    </div>
  )
}

function Mentions({ ctx }) {
  return (
    <ol className="divide-y divide-line/80 overflow-hidden rounded-2xl border border-line bg-surface">
      {MENTIONS.map((m, i) => (
        <motion.li
          key={m.id}
          ref={ctx.source(i)}
          animate={{ opacity: ctx.processed > i ? 0.38 : 1 }}
          transition={{ duration: 0.45 }}
          className="grid grid-cols-[42px_minmax(0,1fr)] gap-2.5 px-3.5 py-[9px]"
        >
          <span className="pt-px text-[12px] tabular-nums text-muted">{m.date}</span>
          <div className="min-w-0">
            <div className="truncate text-[13px] font-medium text-ink">
              <Matched text={m.source} />
            </div>
            <div className="truncate text-[13px] text-ink-2">
              <Matched text={m.title} />
            </div>
          </div>
        </motion.li>
      ))}
    </ol>
  )
}

function Filtered({ ctx }) {
  const [showDropped, setShowDropped] = useState(false)
  const n = Math.min(ctx.revealed, MENTIONS.length)
  const rows = MENTIONS.slice(0, n).map((m, i) => ({ ...m, i }))
  // Zgomotul apare o clipă, cu motivul, apoi cade din listă.
  const visible = rows.filter(
    (m) => m.decision !== 'drop' || showDropped || (ctx.phase !== 'done' && ctx.revealed - m.i <= 2),
  )
  const dropped = rows.filter((m) => m.decision === 'drop')
  const counts = { keep: 0, check: 0, drop: 0 }
  rows.forEach((m) => counts[m.decision]++)

  return (
    <div className="space-y-5">
      {ctx.revealed > MENTIONS.length ? <Summary /> : <SummarySkeleton />}
      {ctx.revealed > MENTIONS.length + 1 && <Listening />}

      <div className="flex flex-wrap gap-2 text-[12.5px]">
        <Tag tone="keep">Păstrate: {counts.keep}</Tag>
        <Tag tone="check">De verificat: {counts.check}</Tag>
        <Tag tone="drop">Eliminate: {counts.drop}</Tag>
      </div>

      <ul>
        <AnimatePresence initial={false}>
          {visible.map((m) => {
            const d = DECISION[m.decision]
            const isDrop = m.decision === 'drop'
            return (
              <motion.li
                key={m.id}
                initial={{ opacity: 0, x: -18, height: 0 }}
                animate={{ opacity: isDrop && !showDropped ? 0.85 : 1, x: 0, height: 'auto' }}
                exit={{ opacity: 0, y: 14, height: 0, transition: { duration: 0.5, ease: EASE } }}
                transition={{ duration: 0.45, ease: EASE }}
                className="overflow-hidden"
              >
                <div className="grid grid-cols-[104px_minmax(0,1fr)_auto] items-start gap-3 border-b border-line/80 py-2.5">
                  <span className="pt-px">
                    <Tag tone={d.tone}>{d.label}</Tag>
                  </span>
                  <div className="min-w-0">
                    <div
                      className={`truncate text-[13px] font-medium ${
                        isDrop ? 'text-ink-2 line-through decoration-drop/50' : 'text-ink'
                      }`}
                    >
                      {m.source} <span className="font-normal text-muted">{m.title}</span>
                    </div>
                    <div className="text-[12.5px] leading-snug text-muted">{m.reason}</div>
                  </div>
                  <span className="pt-px text-[12px] tabular-nums text-muted">{m.date}</span>
                </div>
              </motion.li>
            )
          })}
        </AnimatePresence>
      </ul>

      {ctx.done && dropped.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center justify-between gap-3 rounded-xl bg-paper px-4 py-3 text-[13px] text-ink-2"
        >
          <span>
            {dropped.length} mențiuni eliminate: fotbal, nume de persoană, Adam și Eva.
          </span>
          <button
            type="button"
            onClick={() => setShowDropped((s) => !s)}
            className="shrink-0 rounded-full px-2.5 py-1 font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink"
          >
            {showDropped ? 'Ascunde' : 'Arată-le'}
          </button>
        </motion.div>
      )}
    </div>
  )
}

/** Răspunsul la cele trei întrebări de listening: ce contează, la ce răspundem, ce se repetă. */
function Listening() {
  const toReply = OWN_COMMENTS.filter((c) => c.reply).sort((a, b) => (b.priority ? 1 : 0) - (a.priority ? 1 : 0))
  const { important, recurring } = LISTENING
  const block = (i, children) => (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: i * 0.15, ease: EASE }}
      className="border-t border-line pt-3.5 first:border-t-0 first:pt-0"
    >
      {children}
    </motion.div>
  )
  return (
    <div className="space-y-3.5 rounded-2xl border border-line bg-surface p-5">
      <h4 className="text-[14px] font-semibold text-ink">Ce spune listening-ul</h4>
      {block(
        0,
        <>
          <div className="text-[12.5px] font-semibold text-ink-2">Cele mai importante mențiuni</div>
          <ul className="mt-1.5 space-y-1">
            {important.map((m) => (
              <li key={m.source} className="text-[13px] leading-snug text-ink-2">
                <span className="font-medium text-ink">{m.source}:</span> {m.text}. <span className="text-muted">{m.why}.</span>
              </li>
            ))}
          </ul>
        </>,
      )}
      {block(
        1,
        <>
          <div className="text-[12.5px] font-semibold text-ink-2">
            La ce trebuie să răspundem: {toReply.length} comentarii
          </div>
          <ul className="mt-1.5 space-y-1">
            {toReply.map((c) => (
              <li key={c.id} className="flex items-start gap-2 text-[13px] leading-snug text-ink-2">
                {c.priority ? <Tag tone="drop">Prioritar</Tag> : <Tag tone="accent">{c.topic}</Tag>}
                <span>{c.text}</span>
              </li>
            ))}
          </ul>
        </>,
      )}
      {block(
        2,
        <div className="rounded-xl bg-check-soft/70 px-3.5 py-2.5">
          <div className="text-[12.5px] font-semibold text-check">Problemă recurentă: {recurring.topic}</div>
          <div className="mt-0.5 text-[13px] leading-snug text-ink-2">
            {recurring.detail}. {recurring.action}.
          </div>
        </div>,
      )}
    </div>
  )
}

function SummarySkeleton() {
  return (
    <div className="rounded-2xl border border-dashed border-line-strong/80 p-5">
      <div className="h-2.5 w-2/3 rounded-full bg-line/80" />
      <div className="mt-4 h-8 w-1/3 rounded-lg bg-line/70" />
      <div className="mt-5 h-2.5 rounded-full bg-line/60" />
      <p className="mt-4 text-[12.5px] text-muted">Totalul se recalculează după clasificare.</p>
    </div>
  )
}

function Summary() {
  const { total, sure, noise, unclear } = MONITORING
  const segs = [
    { key: 'sure', label: 'Sigur ADAMA', ...sure, cls: 'bg-keep' },
    { key: 'unclear', label: 'Neclare', ...unclear, cls: 'bg-[#D9A23B]' },
    { key: 'noise', label: 'Zgomot sigur', ...noise, cls: 'bg-drop/75' },
  ]
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: EASE }}
      className="rounded-2xl border border-line bg-gradient-to-b from-keep-soft/50 to-surface p-5"
    >
      <p className="text-[14px] text-ink-2">
        Din <span className="font-semibold text-ink"><CountUp value={total} /></span> vizualizări raportate, doar
      </p>
      <div className="mt-1.5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="font-display text-[46px] font-semibold leading-none tracking-[-0.03em] text-ink">
          <CountUp value={sure.views} delay={0.15} />
        </span>
        <span className="text-[15px] text-ink-2">
          <span className="font-semibold text-keep">({sure.pct}%)</span> sunt sigur despre ADAMA.
        </span>
      </div>

      <div className="mt-5 flex h-2.5 overflow-hidden rounded-full bg-line">
        {segs.map((s, i) => (
          <motion.div
            key={s.key}
            className={`${s.cls} h-full border-r-2 border-surface last:border-r-0`}
            initial={{ width: 0 }}
            animate={{ width: `${(s.views / total) * 100}%` }}
            transition={{ duration: 0.9, delay: 0.25 + i * 0.12, ease: EASE }}
          />
        ))}
      </div>

      <dl className="mt-4 grid grid-cols-3 gap-3">
        {segs.map((s) => (
          <div key={s.key}>
            <dt className="flex items-center gap-1.5 text-[12px] text-muted">
              <span className={`size-2 rounded-full ${s.cls}`} />
              {s.label}
            </dt>
            <dd className="mt-0.5 text-[14px] font-semibold tabular-nums text-ink">
              {fmt(s.views)} <span className="font-normal text-muted">({s.pct}%)</span>
            </dd>
          </div>
        ))}
      </dl>
    </motion.div>
  )
}
