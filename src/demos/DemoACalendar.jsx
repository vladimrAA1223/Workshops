import { motion } from 'framer-motion'
import Transformation from '../components/Transformation'
import { AppTag } from '../components/apps'
import { BRIEF_SOURCES, CALENDAR_CHECKS, CALENDAR_PLAN } from '../data'
import { EASE } from '../lib'

const TRACE = [
  { phase: 'gathering', app: 'drive', text: 'Caută „Caraiman Digital brief” în Drive' },
  { phase: 'gathering', app: 'drive', text: 'Extrage din brief doar cerințele de livrare' },
  { phase: 'gathering', app: 'sheets', text: 'Deschide „Tracker concursuri 2026”' },
  { phase: 'gathering', app: 'calendar', text: 'Citește zilele importante din decembrie' },
  { phase: 'thinking', app: 'think', text: 'Decembrie nu e în campania NTP, deci e off season: 4 postări, nu 8–10' },
  { phase: 'thinking', app: 'think', text: 'Trackerul arată 3 din 4 concursuri. Al patrulea trebuie să intre acum' },
  { phase: 'thinking', app: 'think', text: 'X-Mas Equity rulează pe TV, deci digitalul preia același mesaj' },
  { phase: 'building', app: 'sheets', text: 'Scrie 4 rânduri în „Calendar decembrie”' },
  { phase: 'building', app: 'check', text: 'Adaugă mențiunea de consum responsabil: e o bere' },
  { phase: 'done', app: 'slack', text: 'Pregătește mesajul în #caraiman-social. Nu pleacă fără voi' },
]

export default function DemoACalendar() {
  return (
    <Transformation
      inputTitle="Ce găsește Claude"
      inputMeta="din trei aplicații"
      outputTitle="Calendarul pe decembrie"
      outputMeta="scris în Sheets"
      thinking={[
        'Caut brief-ul în Drive',
        'Aflu ce cere brief-ul pentru decembrie',
        'Verific concursurile rămase',
        'Potrivesc postările cu calendarul',
      ]}
      building="Scriu calendarul"
      sourceCount={BRIEF_SOURCES.length}
      sourceNoun="surse"
      gatherEvery={190}
      stepCount={CALENDAR_PLAN.length + 2}
      stepDelays={[500, 520, 520, 520, 900, 900]}
      trace={TRACE}
      renderInput={(ctx) => <SourceList items={BRIEF_SOURCES} ctx={ctx} />}
      renderOutput={(ctx) => <Plan ctx={ctx} />}
    />
  )
}

export function SourceList({ items, ctx }) {
  return (
    <ol className="divide-y divide-line/80 overflow-hidden rounded-2xl border border-line bg-surface">
      {items.map((s, i) => (
        <motion.li
          key={i}
          ref={ctx.source(i)}
          animate={{ opacity: ctx.processed > i ? 0.4 : 1 }}
          transition={{ duration: 0.45 }}
          className="px-3.5 py-2.5"
        >
          <div className="min-w-0">
            <div className="flex min-w-0 items-center gap-2 text-[12px] text-muted">
              <AppTag app={s.app} />
              <span className="truncate">{s.from}</span>
            </div>
            <div className="text-[13px] leading-snug text-ink">{s.text}</div>
          </div>
        </motion.li>
      ))}
    </ol>
  )
}

const FORMAT_TONE = {
  Foto: 'bg-paper text-ink-2',
  Concurs: 'bg-check-soft text-check',
  Reel: 'bg-accent-soft text-accent',
  Carusel: 'bg-keep-soft text-keep',
}

function Plan({ ctx }) {
  const rows = CALENDAR_PLAN.slice(0, ctx.revealed)
  const checks = ctx.revealed > CALENDAR_PLAN.length
  const slack = ctx.revealed > CALENDAR_PLAN.length + 1

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="flex items-center gap-2.5 border-b border-line bg-paper/60 px-4 py-2.5">
          <AppTag app="sheets" />
          <span className="truncate text-[13px] font-medium text-ink">Calendar decembrie · Caraiman</span>
          <span className="ml-auto shrink-0 text-[12px] tabular-nums text-muted">{rows.length} din 4 postări</span>
        </div>
        <ul>
          {rows.map((r) => (
            <motion.li
              key={r.date}
              initial={{ opacity: 0, x: -14, backgroundColor: 'rgba(228,242,233,1)' }}
              animate={{ opacity: 1, x: 0, backgroundColor: 'rgba(255,255,255,0)' }}
              transition={{ duration: 0.5, ease: EASE, backgroundColor: { duration: 1.4 } }}
              className="grid grid-cols-[52px_minmax(0,1fr)] gap-3 border-b border-line/80 px-4 py-3 last:border-b-0"
            >
              <div className="tabular-nums">
                <div className="text-[13.5px] font-semibold text-ink">{r.date}</div>
                <div className="text-[12px] text-muted">{r.day}</div>
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`rounded-md px-1.5 py-0.5 text-[11.5px] font-medium ${FORMAT_TONE[r.format]}`}>{r.format}</span>
                  <span className="text-[13.5px] font-medium text-ink">{r.title}</span>
                </div>
                <div className="mt-1 text-[12.5px] text-muted">
                  {r.why} · sursa: {r.src}
                </div>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>

      {checks && (
        <motion.ul
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="space-y-1.5 rounded-2xl bg-paper px-4 py-3.5"
        >
          {CALENDAR_CHECKS.map((c, i) => (
            <motion.li
              key={c.text}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.12 }}
              className="flex items-start gap-2.5 text-[13px] leading-snug"
            >
              <span
                className={`mt-px grid size-4 shrink-0 place-items-center rounded-full text-[10px] font-bold text-white ${
                  c.ok ? 'bg-keep' : 'bg-check'
                }`}
              >
                {c.ok ? '✓' : '?'}
              </span>
              <span className={c.ok ? 'text-ink-2' : 'font-medium text-ink'}>{c.text}</span>
            </motion.li>
          ))}
        </motion.ul>
      )}

      {slack && (
        <SlackDraft channel="#caraiman-social">
          Calendarul pe decembrie e în Sheets: 4 postări, cu sursa fiecăreia. O întrebare pentru voi: anunțăm câștigătorii concursului pe 14.12, ca a 5-a postare?
        </SlackDraft>
      )}
    </div>
  )
}

export function SlackDraft({ channel, children, tone = 'draft' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, ease: EASE }}
      className={`rounded-2xl border p-4 ${tone === 'urgent' ? 'border-drop/30 bg-drop-soft/60' : 'border-line bg-surface'}`}
    >
      <div className="flex items-center gap-2.5">
        <AppTag app="slack" />
        <span className="text-[13px] font-semibold text-ink">{channel}</span>
        <span
          className={`ml-auto rounded-full px-2 py-0.5 text-[11.5px] font-medium ${
            tone === 'urgent' ? 'bg-drop text-white' : 'bg-check-soft text-check'
          }`}
        >
          {tone === 'urgent' ? 'Trimis echipei' : 'Ciornă, așteaptă aprobarea'}
        </span>
      </div>
      <p className="mt-2.5 text-[13.5px] leading-relaxed text-ink-2">{children}</p>
    </motion.div>
  )
}
