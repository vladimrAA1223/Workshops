import { motion } from 'framer-motion'
import Transformation from '../components/Transformation'
import { Tag } from '../components/ui'
import { AppTag } from '../components/apps'
import { CONTRACT_HEALTH, CONTRACT_SOURCES } from '../data'
import { EASE } from '../lib'
import { SourceList } from './DemoACalendar'

const STATUS = {
  ok: { tone: 'keep', label: 'În regulă', bar: 'bg-keep' },
  warn: { tone: 'check', label: 'De urmărit', bar: 'bg-[#D9A23B]' },
  bad: { tone: 'drop', label: 'Problemă', bar: 'bg-drop' },
}

const TRACE = [
  { phase: 'gathering', app: 'drive', text: 'Deschide contractul Caraiman 2026 și anexele' },
  { phase: 'gathering', app: 'sheets', text: 'Citește timesheet-ul pe 10 luni și trackerul de livrări' },
  { phase: 'gathering', app: 'socialinsider', text: 'Ia ER-ul lunar, ianuarie–octombrie' },
  { phase: 'gathering', app: 'gmail', text: 'Caută cererile clientului din afara contractului' },
  { phase: 'thinking', app: 'think', text: '512 h lucrate, 420 incluse: 92 h peste contract' },
  { phase: 'thinking', app: 'think', text: 'Din cele 92 h: 38 cereri noi, 32 postări peste plan, 22 revizii' },
  { phase: 'thinking', app: 'think', text: 'Website-ul e în contract, dar nu a mai fost actualizat din iulie' },
  { phase: 'building', app: 'check', text: 'Calculează costul: 92 h × 70 € = 6.440 €' },
  { phase: 'building', app: 'docs', text: 'Scrie fișa de sănătate a contractului, pe 5 zone' },
  { phase: 'done', app: 'check', text: 'Trei subiecte pentru discuția cu clientul' },
]

const AREAS = CONTRACT_HEALTH.areas

export default function DemoContract() {
  return (
    <Transformation
      inputTitle="Ce găsește Claude"
      inputMeta="contract, ore, KPI, mailuri"
      outputTitle="Fișa de sănătate a contractului"
      outputMeta="ianuarie–octombrie"
      thinking={[
        'Citesc contractul și anexele',
        'Adun orele pe zece luni',
        'Compar livrările cu planul',
        'Calculez cât costă diferența',
      ]}
      building="Scriu fișa contractului"
      sourceCount={CONTRACT_SOURCES.length}
      sourceNoun="surse"
      gatherEvery={190}
      stepCount={AREAS.length + 1}
      stepDelays={[700, 1100, 900, 900, 900, 1000]}
      trace={TRACE}
      wideOutput
      renderInput={(ctx) => <SourceList items={CONTRACT_SOURCES} ctx={ctx} />}
      renderOutput={(ctx) => <Health ctx={ctx} />}
    />
  )
}

function Health({ ctx }) {
  const shown = AREAS.slice(0, ctx.revealed)
  const money = ctx.revealed > 1
  const discuss = ctx.revealed > AREAS.length

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="flex items-center gap-2.5 border-b border-line bg-paper/60 px-4 py-2.5">
          <AppTag app="docs" />
          <span className="truncate text-[13px] font-medium text-ink">Caraiman · contract 2026</span>
          <span className="ml-auto flex gap-1" aria-hidden="true">
            {AREAS.map((a, i) => (
              <span key={a.area} className={`h-1.5 w-5 rounded-full ${i < shown.length ? STATUS[a.status].bar : 'bg-line'}`} />
            ))}
          </span>
        </div>

        {money && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="border-b border-line bg-drop-soft/50 px-5 py-4"
          >
            <div className="font-display text-[40px] font-semibold leading-none tracking-[-0.03em] text-drop">
              {CONTRACT_HEALTH.money.value}
            </div>
            <div className="mt-1.5 text-[14px] font-medium text-ink">{CONTRACT_HEALTH.money.label}</div>
            <div className="text-[12.5px] text-ink-2">{CONTRACT_HEALTH.money.detail}</div>
          </motion.div>
        )}

        <ul>
          {shown.map((a) => {
            const s = STATUS[a.status]
            return (
              <motion.li
                key={a.area}
                initial={{ opacity: 0, x: -14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="grid grid-cols-[96px_minmax(0,1fr)] gap-3 border-b border-line/80 px-4 py-3 last:border-b-0"
              >
                <div>
                  <div className="text-[12.5px] font-semibold text-ink">{a.area}</div>
                  <Tag tone={s.tone} className="mt-1">
                    {s.label}
                  </Tag>
                </div>
                <div className="min-w-0">
                  <div className="text-[13.5px] font-medium text-ink">{a.title}</div>
                  <div className="mt-0.5 text-[12.5px] leading-snug text-ink-2">{a.note}</div>
                </div>
              </motion.li>
            )
          })}
        </ul>
      </div>

      {discuss && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="rounded-2xl bg-ink p-5 text-white"
        >
          <div className="text-[13px] font-semibold">De discutat cu clientul, înainte de reînnoire</div>
          <ol className="mt-2.5 space-y-2">
            {CONTRACT_HEALTH.discuss.map((d, i) => (
              <li key={d} className="grid grid-cols-[20px_minmax(0,1fr)] gap-2 text-[13.5px] leading-snug text-white/80">
                <span className="tabular-nums text-white/50">{i + 1}.</span>
                {d}
              </li>
            ))}
          </ol>
        </motion.div>
      )}
    </div>
  )
}
