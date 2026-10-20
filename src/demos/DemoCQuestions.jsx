import { motion } from 'framer-motion'
import Transformation from '../components/Transformation'
import { Tag } from '../components/ui'
import { CLIENT_LIST, CLIENT_MESSAGE_C, QUESTION_GROUPS } from '../data-noi'
import { EASE } from '../lib'

const ORDER = ['a', 'b', 'c']

// Ce face Claude în fundal, pentru banda „În culise”
const TRACE = [
  { phase: 'gathering', app: 'project', text: 'Primește lista cu 7 întrebări pentru client' },
  { phase: 'gathering', app: 'project', text: 'Caută răspunsurile în brief și în brandbook' },
  { phase: 'thinking', app: 'think', text: 'Tagline-ul și evenimentele au deja răspuns în documente' },
  { phase: 'thinking', app: 'think', text: 'Persona e livrabilul nostru: nu întrebăm clientul' },
  { phase: 'thinking', app: 'think', text: 'Limba și bugetul de trial chiar sunt decizii ale clientului' },
  { phase: 'building', app: 'check', text: 'Sortează: 3 au răspuns, 2 rezolvăm noi, 2 merg la client' },
  { phase: 'building', app: 'gmail', text: 'Scrie un singur mesaj cu cele două decizii' },
  { phase: 'done', app: 'check', text: 'Mesajul așteaptă să-l trimiteți voi' },
]

export default function DemoCQuestions() {
  return (
    <Transformation
      inputTitle="Întrebările pentru client"
      inputMeta={`${CLIENT_LIST.length} întrebări, strânse de echipă`}
      outputTitle="Ce pleacă de fapt la client"
      outputMeta="un singur mesaj"
      thinking={[
        'Citesc cele șapte întrebări',
        'Caut răspunsul în brief',
        'Caut răspunsul în brandbook',
        'Scriu un singur mesaj',
      ]}
      building="Sortez întrebările"
      sourceCount={CLIENT_LIST.length}
      sourceNoun="întrebări"
      gatherEvery={170}
      stepCount={CLIENT_LIST.length + 1}
      stepDelays={[...CLIENT_LIST.map(() => 520), 1100]}
      wideOutput
      trace={TRACE}
      renderInput={(ctx) => <List ctx={ctx} />}
      renderOutput={(ctx) => <Sorted ctx={ctx} />}
    />
  )
}

function List({ ctx }) {
  return (
    <ol className="divide-y divide-line/80 overflow-hidden rounded-2xl border border-line bg-surface">
      {CLIENT_LIST.map((q, i) => {
        const g = ctx.revealed > i ? QUESTION_GROUPS[q.group] : null
        return (
          <motion.li
            key={q.id}
            ref={ctx.source(i)}
            animate={{ opacity: ctx.processed > i && q.group !== 'c' && g ? 0.45 : 1 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-[22px_minmax(0,1fr)] gap-2.5 px-4 py-2.5"
          >
            <span className="pt-px text-[12px] tabular-nums text-muted">{q.id}.</span>
            <div className="flex min-w-0 flex-wrap items-center justify-between gap-x-3 gap-y-1">
              <span className={`text-[13.5px] ${g && q.group !== 'c' ? 'text-ink-2 line-through decoration-line-strong' : 'text-ink'}`}>
                {q.q}
              </span>
              {g && (
                <motion.span initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
                  <Tag tone={g.tone}>{g.label}</Tag>
                </motion.span>
              )}
            </div>
          </motion.li>
        )
      })}
    </ol>
  )
}

function Sorted({ ctx }) {
  const n = Math.min(ctx.revealed, CLIENT_LIST.length)
  const shown = CLIENT_LIST.slice(0, n)

  return (
    <div className="space-y-5">
      {ORDER.map((key) => {
        const items = shown.filter((q) => q.group === key)
        if (!items.length) return null
        const g = QUESTION_GROUPS[key]
        return (
          <div key={key}>
            <div className="mb-2 flex items-center gap-2">
              <Tag tone={g.tone}>{g.label}</Tag>
              <span className="text-[12.5px] tabular-nums text-muted">{items.length}</span>
            </div>
            <ul className="space-y-2">
              {items.map((q) => (
                <motion.li
                  key={q.id}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="rounded-xl border border-line px-3.5 py-2.5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                    <span className="text-[13px] font-medium text-ink">
                      {q.id}. {q.q}
                    </span>
                    <span className="text-[11.5px] text-muted">{q.ref}</span>
                  </div>
                  <p className="mt-0.5 text-[12.5px] leading-snug text-ink-2">{q.answer}</p>
                </motion.li>
              ))}
            </ul>
          </div>
        )
      })}

      {ctx.revealed > CLIENT_LIST.length && <Message />}
    </div>
  )
}

function Message() {
  const m = CLIENT_MESSAGE_C
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: EASE }}
      className="rounded-2xl border border-line bg-surface shadow-lift"
    >
      <div className="border-b border-line px-4 py-2.5">
        <div className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-muted">Mesajul către client</div>
        <div className="mt-0.5 text-[13.5px] font-medium text-ink">{m.subject}</div>
      </div>
      <div className="space-y-2.5 px-4 py-3.5 text-[13px] leading-snug text-ink-2">
        <p className="text-ink">{m.intro}</p>
        <ol className="space-y-2">
          {m.items.map((it, i) => (
            <li key={it.q}>
              <div className="font-medium text-ink">
                {i + 1}. {it.q}
              </div>
              <div>a) {it.options[0]}</div>
              <div>b) {it.options[1]}</div>
              <div className="text-muted">{it.rec}</div>
            </li>
          ))}
        </ol>
        <p className="text-ink">{m.close}</p>
      </div>
    </motion.div>
  )
}
