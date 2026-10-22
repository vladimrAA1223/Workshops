import { AnimatePresence, motion } from 'framer-motion'
import Transformation from '../components/Transformation'
import { Tag } from '../components/ui'
import { COMMENTS, SLACK_ALERT } from '../data'
import { EASE } from '../lib'
import { SlackDraft } from './DemoACalendar'

// Regulile de răspuns din ghidul clientului: ce face Claude singur și ce ajunge la oameni.
const MODE = {
  auto: { tone: 'keep', label: 'Răspuns publicat', rule: 'Întrebări din ghid și mulțumiri', action: 'Claude răspunde direct' },
  safety: { tone: 'drop', label: 'Răspuns de siguranță', rule: 'Urgențe medicale', action: 'Răspuns imediat cu 112, echipa anunțată în Slack' },
  approve: { tone: 'check', label: 'Ciornă, la aprobare', rule: 'Reclamații', action: 'Claude scrie, echipa aprobă' },
  team: { tone: 'accent', label: 'Decide echipa', rule: 'Atacuri fără detalii', action: 'Fără răspuns automat' },
  hide: { tone: 'neutral', label: 'Ascuns', rule: 'Spam și linkuri suspecte', action: 'Ascuns de pe pagină' },
}

const modeOf = (c) =>
  c.decision === 'hide' ? 'hide' : c.urgent ? 'safety' : c.decision === 'escalate' ? (c.reply ? 'approve' : 'team') : 'auto'

// Urgența urcă prima; restul rămân în ordinea în care au venit.
const TRIAGED = [...COMMENTS].sort((a, b) => (b.urgent ? 1 : 0) - (a.urgent ? 1 : 0)).map((c) => ({ ...c, mode: modeOf(c) }))
const ORDER = Object.fromEntries(TRIAGED.map((c, i) => [c.id, i]))
const PUBLISHED = TRIAGED.filter((c) => c.mode === 'auto' || c.mode === 'safety').length

const TRACE = [
  { phase: 'gathering', app: 'facebook', text: 'Citește 10 comentarii noi, de sâmbătă și duminică' },
  { phase: 'gathering', app: 'drive', text: 'Deschide „Ghid de răspunsuri Medical Park”, cu regulile de răspuns' },
  { phase: 'thinking', app: 'think', text: 'Comentariul de la 21:40 descrie un simptom acut. Urcă primul' },
  { phase: 'thinking', app: 'think', text: 'Nu dau sfaturi medicale: răspund cu 112 și anunț echipa' },
  { phase: 'thinking', app: 'think', text: 'Prețul RMN nu e în ghid. Nu îl inventez, trimit la site' },
  { phase: 'building', app: 'facebook', text: 'Publică răspunsul de siguranță la urgență' },
  { phase: 'building', app: 'slack', text: 'Anunță urgența în #relatii-pacienti' },
  { phase: 'building', app: 'facebook', text: 'Răspunde la întrebările din ghid și la mulțumiri' },
  { phase: 'building', app: 'facebook', text: 'Lasă ciornă la reclamație și ascunde comentariul cu link suspect' },
  { phase: 'done', app: 'check', text: `${PUBLISHED} răspunsuri publicate, 1 ciornă și 1 decizie așteaptă echipa` },
]

export default function DemoCComments() {
  return (
    <Transformation
      inputTitle="Pagina de Facebook"
      inputMeta="comentariile din weekend"
      outputTitle="Community management"
      outputMeta="după regulile din ghid"
      thinking={[
        'Citesc comentariile din weekend',
        'Caut ce nu poate aștepta',
        'Potrivesc fiecare comentariu cu o regulă',
        'Răspund la ce e de rutină',
      ]}
      building="Răspund la comentarii"
      sourceCount={COMMENTS.length}
      sourceNoun="comentarii"
      gatherEvery={150}
      stepCount={COMMENTS.length + 1}
      stepDelays={[700, ...COMMENTS.slice(1).map(() => 480), 900]}
      trace={TRACE}
      wideOutput
      renderInput={(ctx) => <Thread ctx={ctx} />}
      renderOutput={(ctx) => <Managed ctx={ctx} />}
    />
  )
}

function Avatar({ who, claude }) {
  if (claude)
    return (
      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-accent text-white" aria-hidden="true">
        <svg viewBox="0 0 16 16" className="size-3.5" fill="currentColor">
          <path d="M6.5 2h3v4.5H14v3H9.5V14h-3V9.5H2v-3h4.5z" />
        </svg>
      </span>
    )
  const initials = who.replace(/[^A-ZĂÂÎȘȚ]/g, '').slice(0, 2)
  return (
    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-paper text-[11.5px] font-semibold text-ink-2 ring-1 ring-line">
      {initials}
    </span>
  )
}

/** Comentariile, cu răspunsul lui Claude apărând sub fiecare, ca pe pagină. */
function Thread({ ctx }) {
  return (
    <ol className="space-y-2.5">
      {COMMENTS.map((c, i) => {
        const t = TRIAGED[ORDER[c.id]]
        const answered = ctx.revealed > ORDER[c.id]
        const hidden = answered && t.mode === 'hide'
        return (
          <motion.li
            key={c.id}
            ref={ctx.source(i)}
            animate={{ opacity: hidden ? 0.35 : 1 }}
            transition={{ duration: 0.45 }}
          >
            <div className="flex gap-2.5">
              <Avatar who={c.who} />
              <div className="min-w-0 rounded-2xl rounded-tl-md bg-surface px-3.5 py-2 ring-1 ring-line">
                <div className="flex items-baseline gap-2 text-[12px]">
                  <span className="font-semibold text-ink">{c.who}</span>
                  <span className="text-muted">{c.when}</span>
                  {hidden && <span className="text-muted">· ascuns</span>}
                </div>
                <div className={`text-[13px] leading-snug ${hidden ? 'text-muted line-through' : 'text-ink-2'}`}>{c.text}</div>
              </div>
            </div>
            <AnimatePresence>
              {answered && (t.mode === 'auto' || t.mode === 'safety' || t.mode === 'approve') && (
                <motion.div
                  initial={{ opacity: 0, height: 0, y: -4 }}
                  animate={{ opacity: 1, height: 'auto', y: 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="overflow-hidden"
                >
                  <div className="ml-10 mt-1.5 flex gap-2">
                    <Avatar claude />
                    <div
                      className={`min-w-0 rounded-2xl rounded-tl-md px-3 py-1.5 ${
                        t.mode === 'approve' ? 'border border-dashed border-check/60 bg-check-soft/40' : 'bg-accent-soft'
                      }`}
                    >
                      <div className="text-[11.5px] font-semibold text-accent">
                        Medical Park {t.mode === 'approve' ? '· ciornă, nepublicată' : '· acum'}
                      </div>
                      <div className="text-[12.5px] leading-snug text-ink-2">{c.reply}</div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.li>
        )
      })}
    </ol>
  )
}

function Managed({ ctx }) {
  const rows = TRIAGED.slice(0, ctx.revealed)
  const counts = Object.fromEntries(Object.keys(MODE).map((k) => [k, 0]))
  rows.forEach((c) => counts[c.mode]++)
  const alert = ctx.revealed > COMMENTS.length

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-line bg-surface p-4">
        <div className="text-[12.5px] font-semibold text-ink">Regulile din ghidul clientului</div>
        <ul className="mt-2 space-y-1.5">
          {Object.entries(MODE).map(([k, m]) => (
            <li key={k} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 text-[12.5px]">
              <span className="text-ink-2">
                <span className="font-medium text-ink">{m.rule}:</span> {m.action}
              </span>
              <span className="tabular-nums text-muted">{counts[k]}</span>
            </li>
          ))}
        </ul>
      </div>

      <ul className="space-y-2">
        <AnimatePresence initial={false}>
          {rows.map((c) => {
            const m = MODE[c.mode]
            return (
              <motion.li
                key={c.id}
                initial={{ opacity: 0, x: -16, height: 0 }}
                animate={{ opacity: 1, x: 0, height: 'auto' }}
                transition={{ duration: 0.45, ease: EASE }}
                className="overflow-hidden"
              >
                <div className={`rounded-2xl border px-4 py-2.5 ${c.urgent ? 'border-drop/40 bg-drop-soft/50' : 'border-line bg-surface'}`}>
                  <div className="flex flex-wrap items-center gap-2">
                    {c.urgent && (
                      <span className="rounded-full bg-drop px-2 py-[3px] text-[11.5px] font-semibold leading-none text-white">Urgent</span>
                    )}
                    <Tag tone={m.tone}>{m.label}</Tag>
                    <span className="min-w-0 truncate text-[13px] text-ink">{c.text}</span>
                  </div>
                  <p className="mt-1 text-[12.5px] text-muted">
                    {c.reason}
                    {c.route ? ` · Slack ${c.route}` : ''}
                  </p>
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
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-xl bg-paper px-4 py-3 text-[13px] text-ink-2">
          <span className="font-medium text-ink">Comentariile de sâmbătă au primit răspuns sâmbătă.</span> {PUBLISHED} răspunsuri publicate după
          ghid. Reclamația și atacul așteaptă echipa, iar spamul e ascuns.
        </motion.p>
      )}
    </div>
  )
}
