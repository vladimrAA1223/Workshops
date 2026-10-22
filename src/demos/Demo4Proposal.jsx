import { motion } from 'framer-motion'
import Transformation from '../components/Transformation'
import { Tag } from '../components/ui'
import { TENDER_CRITERIA, TENDER_FINDINGS, TENDER_SOURCES } from '../data'
import { EASE } from '../lib'

const STATUS = {
  strong: { tone: 'keep', label: 'Punctează', bar: 'bg-keep' },
  partial: { tone: 'check', label: 'Parțial', bar: 'bg-[#D9A23B]' },
  missing: { tone: 'drop', label: 'Lipsește', bar: 'bg-drop' },
}

const COUNT = Object.fromEntries(Object.keys(STATUS).map((k) => [k, TENDER_CRITERIA.filter((c) => c.status === k).length]))

// Ce face Claude în fundal, pentru banda „În culise”
const TRACE = [
  { phase: 'gathering', app: 'drive', text: 'Deschide propunerea tehnică: 56 de slide-uri' },
  { phase: 'gathering', app: 'drive', text: 'Deschide ToR-ul (Annex B), cu criteriile și livrabilele' },
  { phase: 'thinking', app: 'think', text: 'Criteriul „persoane publice care susțin”: nicio dovadă, doar excluderi' },
  { phase: 'thinking', app: 'think', text: 'ToR cere vizitatori unici, propunerea dă 900K sesiuni' },
  { phase: 'thinking', app: 'think', text: 'Pre-testarea din §6 e obligatorie și lipsește din plan' },
  { phase: 'thinking', app: 'think', text: 'Pe slide-ul 36, un motiv de excludere e copiat de la altă persoană' },
  { phase: 'building', app: 'docs', text: 'Scrie fișa: 10 criterii, cu slide-ul pentru fiecare' },
  { phase: 'building', app: 'docs', text: 'Lasă comentarii pe slide-urile 5, 32, 36, 51 și 52' },
  { phase: 'done', app: 'check', text: 'Cinci lucruri de făcut până la depunere' },
]

export default function Demo4Proposal() {
  return (
    <Transformation
      inputTitle="Propunerea și ToR-ul"
      inputMeta="56 de slide-uri, Annex B"
      outputTitle="Fișa înainte de depunere"
      outputMeta="criteriu cu criteriu"
      thinking={[
        'Citesc propunerea, slide cu slide',
        'Iau criteriile de evaluare din ToR',
        'Caut dovada pentru fiecare criteriu',
        'Verific cerințele obligatorii',
        'Recitesc cifrele și textul',
      ]}
      building="Scriu fișa"
      sourceCount={TENDER_SOURCES.length}
      sourceNoun="extrase"
      gatherEvery={160}
      stepCount={5}
      stepDelays={[800, 1100, 1000, 1000, 900]}
      wideOutput
      trace={TRACE}
      renderInput={(ctx) => <Sources ctx={ctx} />}
      renderOutput={(ctx) => <Review ctx={ctx} />}
    />
  )
}

function Sources({ ctx }) {
  const groups = ['Propunere', 'ToR']
  let idx = -1
  return (
    <div className="space-y-4">
      {groups.map((g) => (
        <div key={g}>
          <div className="mb-2 text-[12.5px] text-muted">{g === 'ToR' ? 'Terms of Reference, Annex B' : 'Propunerea tehnică, extrase'}</div>
          <ol className="divide-y divide-line/80 overflow-hidden rounded-2xl border border-line bg-surface">
            {TENDER_SOURCES.filter((s) => s.doc === g).map((s) => {
              idx += 1
              const i = idx
              return (
                <motion.li
                  key={s.ref + s.text}
                  ref={ctx.source(i)}
                  animate={{ opacity: ctx.processed > i ? 0.45 : 1 }}
                  transition={{ duration: 0.45 }}
                  className="grid grid-cols-[86px_minmax(0,1fr)] gap-3 px-3.5 py-2.5"
                >
                  <span className="pt-px text-[12px] font-medium tabular-nums text-muted">{s.ref}</span>
                  <span className="text-[13px] leading-snug text-ink-2">{s.text}</span>
                </motion.li>
              )
            })}
          </ol>
        </div>
      ))}
    </div>
  )
}

const rise = { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.5, ease: EASE } }

function Group({ title, tone, items }) {
  return (
    <motion.div {...rise} className="rounded-2xl border border-line bg-surface p-4">
      <div className="flex items-center gap-2">
        <Tag tone={tone}>{title}</Tag>
        <span className="text-[12px] tabular-nums text-muted">{items.length}</span>
      </div>
      <ul className="mt-2.5 space-y-2">
        {items.map((f) => (
          <li key={f.title} className="text-[13px] leading-snug">
            <span className="font-medium text-ink">{f.title}.</span> <span className="text-ink-2">{f.note}</span>
            <span className="mt-0.5 block text-[11.5px] text-muted">{f.ref}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  )
}

function Review({ ctx }) {
  const r = ctx.revealed
  const { mandatory, risks, consistency, actions } = TENDER_FINDINGS
  const total = TENDER_CRITERIA.length

  return (
    <div className="space-y-4">
      <motion.div {...rise} className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="border-b border-line px-5 py-4">
          <div className="text-[13px] text-ink-2">Criteriile de evaluare din ToR §9</div>
          <div className="mt-1 flex flex-wrap items-baseline gap-x-4 gap-y-1">
            {Object.entries(STATUS).map(([k, s]) => (
              <span key={k} className="flex items-baseline gap-1.5">
                <span className="font-display text-[30px] font-semibold leading-none tracking-[-0.02em] text-ink">{COUNT[k]}</span>
                <span className="text-[13px] text-ink-2">{s.label.toLowerCase()}</span>
              </span>
            ))}
          </div>
          <div className="mt-3 flex h-2 overflow-hidden rounded-full bg-line">
            {Object.entries(STATUS).map(([k, s], i) => (
              <motion.div
                key={k}
                className={`${s.bar} h-full border-r-2 border-surface last:border-r-0`}
                initial={{ width: 0 }}
                animate={{ width: `${(COUNT[k] / total) * 100}%` }}
                transition={{ duration: 0.8, delay: 0.2 + i * 0.1, ease: EASE }}
              />
            ))}
          </div>
          <div className="mt-2 text-[11.5px] text-muted">Oferta financiară se evaluează separat.</div>
        </div>
        <ul>
          {TENDER_CRITERIA.map((c, i) => {
            const s = STATUS[c.status]
            return (
              <motion.li
                key={c.name}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + i * 0.07, duration: 0.4, ease: EASE }}
                className={`grid grid-cols-[96px_minmax(0,1fr)] gap-3 border-b border-line/80 px-4 py-2.5 last:border-b-0 ${
                  c.status === 'missing' ? 'bg-drop-soft/40' : ''
                }`}
              >
                <span className="pt-px">
                  <Tag tone={s.tone}>{s.label}</Tag>
                </span>
                <span className="min-w-0 text-[13px] leading-snug">
                  <span className="font-medium text-ink">{c.name}.</span> <span className="text-ink-2">{c.note}</span>
                  <span className="mt-0.5 block text-[11.5px] text-muted">{c.ref}</span>
                </span>
              </motion.li>
            )
          })}
        </ul>
      </motion.div>

      {r > 1 && <Group title="Obligatoriu în ToR, lipsă în propunere" tone="drop" items={mandatory} />}
      {r > 2 && <Group title="Riscuri" tone="check" items={risks} />}
      {r > 3 && <Group title="Consistență și text" tone="neutral" items={consistency} />}

      {r > 4 && (
        <motion.div {...rise} className="rounded-2xl bg-ink p-5 text-white">
          <div className="text-[13px] font-semibold">Ce faceți până la depunere</div>
          <ol className="mt-2.5 space-y-2">
            {actions.map((a, i) => (
              <li key={a} className="grid grid-cols-[20px_minmax(0,1fr)] gap-2 text-[13.5px] leading-snug text-white/80">
                <span className="tabular-nums text-white/50">{i + 1}.</span>
                {a}
              </li>
            ))}
          </ol>
        </motion.div>
      )}
    </div>
  )
}
