import { motion } from 'framer-motion'
import Transformation from '../components/Transformation'
import { Tag } from '../components/ui'
import { DESIGNER_QUESTIONS, VERDICT } from '../data-noi'
import { EASE } from '../lib'

const CARD = {
  green: 'border-keep/25',
  yellow: 'border-check/30',
  red: 'border-drop/30 bg-drop-soft/25',
}

// Ce face Claude în fundal, pentru banda „În culise”
const TRACE = [
  { phase: 'gathering', app: 'project', text: 'Primește 5 întrebări de la designeri' },
  { phase: 'gathering', app: 'project', text: 'Deschide brandbook-ul și jurnalul de decizii' },
  { phase: 'thinking', app: 'think', text: 'Magenta și movul sunt marcate greșit în paletă, p. 16' },
  { phase: 'thinking', app: 'think', text: 'Headline-ul se scrie în Monea Alegante, nu în Montserrat' },
  { phase: 'thinking', app: 'think', text: 'Limba pe social nu are regulă explicită: decide clientul' },
  { phase: 'building', app: 'check', text: 'Verde 3, galben 1, roșu 1' },
  { phase: 'building', app: 'docs', text: 'Scrie mesajul pentru client, cu două opțiuni și o recomandare' },
  { phase: 'done', app: 'project', text: 'Notează decizia galbenă în jurnalul de decizii' },
]

export default function DemoBSparring() {
  return (
    <Transformation
      inputTitle="Întrebările designerilor"
      inputMeta="înainte să ajungă la AM"
      outputTitle="Răspunsul sparring partner-ului"
      outputMeta="cu pagina din brandbook"
      thinking={[
        'Citesc întrebările',
        'Verific jurnalul de decizii',
        'Caut regula în brandbook',
        'Aleg cine decide',
      ]}
      building="Răspund, una câte una"
      sourceCount={DESIGNER_QUESTIONS.length}
      sourceNoun="întrebări"
      gatherEvery={220}
      stepCount={DESIGNER_QUESTIONS.length + 1}
      stepDelays={[700, 800, 800, 1100, 1300, 900]}
      wideOutput
      trace={TRACE}
      renderInput={(ctx) => <Questions ctx={ctx} />}
      renderOutput={(ctx) => <Answers ctx={ctx} />}
    />
  )
}

function Questions({ ctx }) {
  return (
    <ol className="space-y-2.5">
      {DESIGNER_QUESTIONS.map((q, i) => {
        const answered = ctx.revealed > i
        const v = VERDICT[q.verdict]
        return (
          <motion.li
            key={q.id}
            ref={ctx.source(i)}
            animate={{ opacity: ctx.processed > i && !answered ? 0.5 : 1 }}
            transition={{ duration: 0.4 }}
            className="rounded-2xl rounded-tl-md border border-line bg-surface px-4 py-3"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-[12px] text-muted">{q.who}</span>
              {answered && (
                <motion.span initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
                  <Tag tone={v.tone}>{v.label}</Tag>
                </motion.span>
              )}
            </div>
            <p className="mt-1 text-[13.5px] leading-snug text-ink">{q.q}</p>
          </motion.li>
        )
      })}
    </ol>
  )
}

function Answers({ ctx }) {
  const shown = DESIGNER_QUESTIONS.slice(0, Math.min(ctx.revealed, DESIGNER_QUESTIONS.length))
  const toClient = DESIGNER_QUESTIONS.filter((q) => q.verdict === 'red').length

  return (
    <div className="space-y-3">
      {shown.map((q) => {
        const v = VERDICT[q.verdict]
        return (
          <motion.div
            key={q.id}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className={`rounded-2xl border p-4 ${CARD[q.verdict]}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="flex items-center gap-2">
                <Tag tone={v.tone}>{v.label}</Tag>
                <span className="text-[13.5px] font-semibold text-ink">{v.action}</span>
              </span>
              <span className="text-[12px] text-muted">{q.ref}</span>
            </div>
            <p className="mt-2 text-[13px] leading-snug text-ink-2">{q.answer}</p>
            <p className="mt-1.5 text-[13px] font-medium leading-snug text-ink">{q.todo}</p>

            {q.message && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                transition={{ duration: 0.5, delay: 0.35, ease: EASE }}
                className="overflow-hidden"
              >
                <div className="mt-3 rounded-xl border border-line bg-surface p-3.5">
                  <div className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-muted">Mesaj pentru client</div>
                  <p className="mt-1.5 text-[13px] text-ink">{q.message.intro}</p>
                  <ol className="mt-1 space-y-0.5">
                    {q.message.options.map((o, k) => (
                      <li key={o} className="text-[13px] text-ink-2">
                        {k + 1}. {o}
                      </li>
                    ))}
                  </ol>
                  <p className="mt-1.5 text-[13px] text-ink">{q.message.close}</p>
                </div>
              </motion.div>
            )}
          </motion.div>
        )
      })}

      {ctx.revealed > DESIGNER_QUESTIONS.length && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="rounded-2xl border border-line bg-gradient-to-b from-keep-soft/50 to-surface p-5"
        >
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="font-display text-[40px] font-semibold leading-none tracking-[-0.03em] text-ink">
              {toClient} din {DESIGNER_QUESTIONS.length}
            </span>
            <span className="text-[15px] text-ink-2">întrebări ajung la client.</span>
          </div>
          <p className="mt-3 text-[13px] leading-snug text-ink-2">
            Când clientul răspunde, decizia intră în jurnal. Data viitoare, aceeași întrebare primește verde.
          </p>
        </motion.div>
      )}
    </div>
  )
}
