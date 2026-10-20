import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import Transformation from '../components/Transformation'
import { EMAIL, RAW_NUMBERS } from '../data'
import { EASE } from '../lib'

const FLAT = RAW_NUMBERS.flatMap((g) => g.items)
const NUMBER = /(\d[\d.,]*%?|−\d+)/

// Ce face Claude în fundal, pentru banda „În culise”
const TRACE = [
  { phase: 'gathering', app: 'drive', text: 'Adună cifrele verificate din demo-urile 1 și 2' },
  { phase: 'thinking', app: 'think', text: 'Clientul va întreba de ce a scăzut engagementul' },
  { phase: 'thinking', app: 'think', text: 'Nu ascund scăderea: o explic prin volum și buget' },
  { phase: 'thinking', app: 'think', text: 'Propunerea rămâne propunere, decizia e a clientului' },
  { phase: 'building', app: 'gmail', text: 'Scrie ciorna în Gmail, fără să o trimită' },
  { phase: 'done', app: 'check', text: 'Ciorna așteaptă revizia echipei' },
]

export default function Demo6Email() {
  return (
    <Transformation
      inputTitle="Cifrele verificate"
      inputMeta="din demo-urile 1 și 2"
      outputTitle="Ciorna de mail"
      outputMeta="de revizuit de echipă"
      thinking={[
        'Adun cifrele verificate',
        'Aleg ce contează pentru client',
        'Explic scăderea, fără scuze',
        'Formulez propunerea, nu decizia',
      ]}
      building="Scriu ciorna"
      sourceCount={FLAT.length}
      sourceNoun="cifre"
      gatherEvery={150}
      stepCount={EMAIL.paragraphs.length + 2}
      stepDelays={[300, 450, 1300, 1100, 1500, 1400, 600, 600]}
      trace={TRACE}
      renderInput={(ctx) => <Numbers ctx={ctx} />}
      renderOutput={(ctx) => <Draft ctx={ctx} />}
    />
  )
}

function Numbers({ ctx }) {
  let idx = -1
  return (
    <div className="space-y-5">
      {RAW_NUMBERS.map((g) => (
        <div key={g.group}>
          <div className="mb-2 text-[12.5px] text-muted">{g.group}</div>
          <ul className="overflow-hidden rounded-2xl border border-line bg-surface">
            {g.items.map((it) => {
              idx += 1
              const i = idx
              return (
                <motion.li
                  key={it.k}
                  ref={ctx.source(i)}
                  animate={{ opacity: ctx.processed > i ? 0.45 : 1 }}
                  className="flex items-baseline justify-between gap-4 border-b border-line/80 px-4 py-2.5 last:border-b-0"
                >
                  <span className="text-[13px] text-ink-2">{it.k}</span>
                  <span className="text-right text-[13.5px] font-semibold tabular-nums text-ink">{it.v}</span>
                </motion.li>
              )
            })}
          </ul>
        </div>
      ))}
    </div>
  )
}

function Words({ text }) {
  const reduce = useReducedMotion()
  const words = text.split(/(\s+)/)
  return words.map((w, i) => {
    if (/^\s+$/.test(w)) return w.includes('\n') ? <br key={i} /> : ' '
    const parts = w.split(NUMBER)
    return (
      <motion.span
        key={i}
        initial={reduce ? false : { opacity: 0, filter: 'blur(3px)' }}
        animate={{ opacity: 1, filter: 'blur(0px)' }}
        transition={{ duration: 0.3, delay: i * 0.011 }}
      >
        {parts.map((p, j) =>
          NUMBER.test(p) && /\d/.test(p) ? (
            <span key={j} className="rounded-[3px] bg-accent-soft px-[2px] font-medium text-ink">
              {p}
            </span>
          ) : (
            p
          ),
        )}
      </motion.span>
    )
  })
}

function Draft({ ctx }) {
  const [copied, setCopied] = useState(false)
  const paras = EMAIL.paragraphs.slice(0, Math.max(0, ctx.revealed - 1))
  const footer = ctx.revealed > EMAIL.paragraphs.length + 1

  const copy = async () => {
    const text = `Subiect: ${EMAIL.subject}\n\n${EMAIL.paragraphs.join('\n\n')}`
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <dl className="divide-y divide-line/80 text-[13px]">
        <div className="flex gap-3 px-5 py-2.5">
          <dt className="w-14 shrink-0 text-muted">Către</dt>
          <dd className="text-ink">{EMAIL.to}</dd>
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex gap-3 px-5 py-2.5"
        >
          <dt className="w-14 shrink-0 text-muted">Subiect</dt>
          <dd className="font-medium text-ink">{EMAIL.subject}</dd>
        </motion.div>
      </dl>
      <div className="min-h-[300px] space-y-3.5 border-t border-line px-5 py-5 text-[14.5px] leading-[1.65] text-ink-2">
        {paras.map((p, i) => (
          <p key={i} className={i === 0 ? 'text-ink' : ''}>
            <Words text={p} />
          </p>
        ))}
      </div>
      {footer && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-paper/60 px-5 py-3"
        >
          <p className="text-[12.5px] leading-snug text-ink-2">
            <span className="font-medium text-ink">Ciornă.</span> Propunerea e a echipei: voi decideți ce trimiteți.
          </p>
          <button
            type="button"
            onClick={copy}
            className="rounded-full border border-line-strong bg-surface px-3.5 py-1.5 text-[12.5px] font-medium text-ink transition-colors hover:border-ink/40"
          >
            {copied ? 'Copiat' : 'Copiază textul'}
          </button>
        </motion.div>
      )}
    </div>
  )
}
