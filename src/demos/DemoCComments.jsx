import { AnimatePresence, motion } from 'framer-motion'
import Transformation from '../components/Transformation'
import { Tag } from '../components/ui'
import { COMMENTS, SLACK_ALERT } from '../data'
import { EASE } from '../lib'
import { SlackDraft } from './DemoACalendar'

const DECISION = {
  reply: { tone: 'accent', label: 'Răspuns propus' },
  thanks: { tone: 'keep', label: 'Mulțumire' },
  escalate: { tone: 'drop', label: 'La echipă' },
  hide: { tone: 'neutral', label: 'Spam, de ascuns' },
}

// Urgența urcă prima; restul rămân în ordinea în care au venit.
const TRIAGED = [...COMMENTS].sort((a, b) => (b.urgent ? 1 : 0) - (a.urgent ? 1 : 0))
const DRAFTS = COMMENTS.filter((c) => c.reply).length

const TRACE = [
  { phase: 'gathering', app: 'facebook', text: 'Citește 10 comentarii noi, de sâmbătă și duminică' },
  { phase: 'gathering', app: 'drive', text: 'Deschide „Ghid de răspunsuri Medical Park”' },
  { phase: 'thinking', app: 'think', text: 'Comentariul de la 21:40 descrie un simptom acut. Urcă primul' },
  { phase: 'thinking', app: 'think', text: 'Nu dau sfaturi medicale: trimit la 112 și la echipă' },
  { phase: 'thinking', app: 'think', text: 'Prețul RMN nu e în ghid. Nu îl inventez, trimit la site' },
  { phase: 'building', app: 'slack', text: 'Anunță urgența în #relatii-pacienti' },
  { phase: 'building', app: 'slack', text: 'Trimite aceleiași echipe reclamația de la urgențe' },
  { phase: 'building', app: 'facebook', text: `Salvează ${DRAFTS} răspunsuri ca ciorne, nepublicate` },
  { phase: 'building', app: 'facebook', text: 'Propune ascunderea comentariului cu link suspect' },
  { phase: 'done', app: 'check', text: `Nimic publicat. ${DRAFTS} ciorne așteaptă aprobarea voastră` },
]

export default function DemoCComments() {
  return (
    <Transformation
      inputTitle="Comentarii noi"
      inputMeta="pagina de Facebook, weekend"
      outputTitle="Comentarii sortate"
      outputMeta="cu ciornă sau escaladare"
      thinking={[
        'Citesc comentariile din weekend',
        'Caut ce nu poate aștepta',
        'Potrivesc răspunsurile cu ghidul',
        'Pregătesc ciornele',
      ]}
      building="Sortez comentariile"
      sourceCount={COMMENTS.length}
      sourceNoun="comentarii"
      gatherEvery={150}
      stepCount={COMMENTS.length + 1}
      stepDelays={[700, ...COMMENTS.slice(1).map(() => 420), 900]}
      trace={TRACE}
      wideOutput
      renderInput={(ctx) => <Incoming ctx={ctx} />}
      renderOutput={(ctx) => <Triage ctx={ctx} />}
    />
  )
}

function Avatar({ who }) {
  const initials = who.replace(/[^A-ZĂÂÎȘȚ]/g, '').slice(0, 2)
  return (
    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-paper text-[11.5px] font-semibold text-ink-2 ring-1 ring-line">
      {initials}
    </span>
  )
}

function Incoming({ ctx }) {
  return (
    <ol className="space-y-2">
      {COMMENTS.map((c, i) => (
        <motion.li
          key={c.id}
          ref={ctx.source(i)}
          animate={{ opacity: ctx.processed > i ? 0.4 : 1 }}
          transition={{ duration: 0.45 }}
          className="flex gap-2.5"
        >
          <Avatar who={c.who} />
          <div className="min-w-0 rounded-2xl rounded-tl-md bg-surface px-3.5 py-2 ring-1 ring-line">
            <div className="flex items-baseline gap-2 text-[12px]">
              <span className="font-semibold text-ink">{c.who}</span>
              <span className="text-muted">{c.when}</span>
            </div>
            <div className="text-[13px] leading-snug text-ink-2">{c.text}</div>
          </div>
        </motion.li>
      ))}
    </ol>
  )
}

function Triage({ ctx }) {
  const rows = TRIAGED.slice(0, ctx.revealed)
  const counts = { reply: 0, thanks: 0, escalate: 0, hide: 0 }
  rows.forEach((c) => counts[c.decision]++)
  const alert = ctx.revealed > COMMENTS.length

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {Object.entries(DECISION).map(([k, d]) => (
          <Tag key={k} tone={d.tone}>
            {d.label}: {counts[k]}
          </Tag>
        ))}
      </div>

      <ul className="space-y-2">
        <AnimatePresence initial={false}>
          {rows.map((c) => {
            const d = DECISION[c.decision]
            return (
              <motion.li
                key={c.id}
                initial={{ opacity: 0, x: -16, height: 0 }}
                animate={{ opacity: 1, x: 0, height: 'auto' }}
                transition={{ duration: 0.45, ease: EASE }}
                className="overflow-hidden"
              >
                <div
                  className={`rounded-2xl border px-4 py-3 ${
                    c.urgent ? 'border-drop/40 bg-drop-soft/50' : 'border-line bg-surface'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2">
                    {c.urgent && (
                      <span className="rounded-full bg-drop px-2 py-[3px] text-[11.5px] font-semibold leading-none text-white">
                        Urgent
                      </span>
                    )}
                    <Tag tone={d.tone}>{d.label}</Tag>
                    <span className="text-[12px] text-muted">
                      {c.who} · {c.when}
                    </span>
                    {c.route && <span className="ml-auto text-[12px] font-medium text-ink-2">→ Slack {c.route}</span>}
                  </div>
                  <p
                    className={`mt-1.5 text-[13.5px] leading-snug ${
                      c.decision === 'hide' ? 'text-muted line-through decoration-line-strong' : 'text-ink'
                    }`}
                  >
                    {c.text}
                  </p>
                  <p className="mt-0.5 text-[12.5px] text-muted">{c.reason}</p>
                  {c.reply && (
                    <div className="mt-2 rounded-xl bg-paper px-3 py-2 text-[13px] leading-snug text-ink-2">
                      <span className="mr-1.5 text-[11.5px] font-semibold text-accent">Ciornă</span>
                      {c.reply}
                    </div>
                  )}
                </div>
              </motion.li>
            )
          })}
        </AnimatePresence>
      </ul>

      {alert && (
        <SlackDraft channel={SLACK_ALERT.channel} tone="urgent">
          {SLACK_ALERT.text}
        </SlackDraft>
      )}

      {ctx.done && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="rounded-xl bg-paper px-4 py-3 text-[13px] text-ink-2"
        >
          <span className="font-medium text-ink">Nimic nu s-a publicat.</span> {DRAFTS} ciorne așteaptă aprobarea voastră pe pagină.
        </motion.p>
      )}
    </div>
  )
}
