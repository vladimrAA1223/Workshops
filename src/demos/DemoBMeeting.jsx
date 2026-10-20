import { motion } from 'framer-motion'
import Transformation from '../components/Transformation'
import { AppTag } from '../components/apps'
import { MEETING_PREP, MEETING_SOURCES } from '../data'
import { EASE } from '../lib'
import { SourceList } from './DemoACalendar'

const TRACE = [
  { phase: 'gathering', app: 'calendar', text: 'Găsește ședința de joi, 10:00, cu ADAMA' },
  { phase: 'gathering', app: 'gmail', text: 'Caută firele cu ADAMA din ultimele 14 zile' },
  { phase: 'gathering', app: 'gmail', text: 'Citește 3 fire, dintre care unul intern' },
  { phase: 'gathering', app: 'drive', text: 'Deschide raportul, monitorizarea și ciorna de mail' },
  { phase: 'gathering', app: 'drive', text: 'Deschide minuta ședinței din 24.09' },
  { phase: 'thinking', app: 'think', text: 'Întrebarea despre scădere are deja răspuns: e în raportul recalculat' },
  { phase: 'thinking', app: 'think', text: 'Minuta promite calendarul pe noiembrie până pe 20.10. Adică azi' },
  { phase: 'thinking', app: 'think', text: 'Bugetul de boost nu e aprobat, deci nu intră în promisiuni' },
  { phase: 'building', app: 'docs', text: 'Scrie pregătirea pe o singură pagină' },
  { phase: 'building', app: 'check', text: 'Verifică fiecare cifră față de raportul recalculat' },
  { phase: 'done', app: 'calendar', text: 'Atașează pagina la invitație, vizibilă doar pentru echipă' },
]

export default function DemoBMeeting() {
  return (
    <Transformation
      inputTitle="Ce găsește Claude"
      inputMeta="mail, calendar, Drive"
      outputTitle="Pregătirea ședinței"
      outputMeta="o pagină, pentru echipă"
      thinking={[
        'Găsesc ședința în calendar',
        'Citesc mailurile cu clientul',
        'Verific ce am promis data trecută',
        'Pun totul pe o pagină',
      ]}
      building="Scriu pregătirea"
      sourceCount={MEETING_SOURCES.length}
      sourceNoun="surse"
      gatherEvery={190}
      stepCount={5}
      stepDelays={[600, 900, 1000, 900, 800]}
      trace={TRACE}
      renderInput={(ctx) => <SourceList items={MEETING_SOURCES} ctx={ctx} />}
      renderOutput={(ctx) => <Prep ctx={ctx} />}
    />
  )
}

const rise = { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.5, ease: EASE } }

function Prep({ ctx }) {
  const p = MEETING_PREP
  const r = ctx.revealed
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex items-center gap-2.5 border-b border-line bg-paper/60 px-4 py-2.5">
        <AppTag app="docs" />
        <span className="truncate text-[13px] font-medium text-ink">Pregătire · {p.title}</span>
      </div>

      <div className="space-y-5 px-5 py-5">
        <motion.div {...rise}>
          <div className="font-display text-[22px] font-semibold leading-tight tracking-[-0.02em] text-ink">{p.title}</div>
          <div className="mt-0.5 text-[13px] text-muted">{p.when}</div>

          <h4 className="mt-4 text-[12.5px] font-semibold text-ink">Ce întreabă clientul</h4>
          <ul className="mt-2 space-y-2.5">
            {p.asks.map((a) => (
              <li key={a.q} className="border-l-2 border-accent/40 pl-3">
                <div className="text-[13.5px] font-medium text-ink">{a.q}</div>
                <div className="text-[13px] leading-snug text-ink-2">{a.a}</div>
                <div className="mt-0.5 text-[11.5px] text-muted">{a.src}</div>
              </li>
            ))}
          </ul>
        </motion.div>

        {r > 1 && (
          <motion.div {...rise}>
            <h4 className="text-[12.5px] font-semibold text-ink">Cifrele de adus</h4>
            <dl className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {p.numbers.map((n, i) => (
                <motion.div
                  key={n.k}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1, duration: 0.4, ease: EASE }}
                  className="rounded-xl bg-paper px-3 py-2.5"
                >
                  <dd className="font-display text-[19px] font-semibold tabular-nums tracking-[-0.02em] text-ink">{n.v}</dd>
                  <dt className="text-[11.5px] text-muted">{n.k}</dt>
                </motion.div>
              ))}
            </dl>
          </motion.div>
        )}

        {r > 2 && (
          <motion.div {...rise}>
            <h4 className="text-[12.5px] font-semibold text-ink">Atenție înainte de ședință</h4>
            <ul className="mt-2 space-y-2">
              {p.warnings.map((w, i) => (
                <motion.li
                  key={w.title}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.18, duration: 0.4, ease: EASE }}
                  className={`rounded-xl px-3.5 py-2.5 ${i === 0 ? 'bg-drop-soft' : 'bg-check-soft/70'}`}
                >
                  <div className={`text-[13.5px] font-medium ${i === 0 ? 'text-drop' : 'text-ink'}`}>{w.title}</div>
                  <div className="text-[12.5px] leading-snug text-ink-2">
                    {w.note} <span className="text-muted">· {w.src}</span>
                  </div>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}

        {r > 3 && (
          <motion.div {...rise}>
            <h4 className="text-[12.5px] font-semibold text-ink">Agenda propusă</h4>
            <ol className="mt-2 space-y-1.5">
              {p.agenda.map(([t, min], i) => (
                <li key={t} className="grid grid-cols-[18px_minmax(0,1fr)_64px] items-center gap-2.5 text-[13px]">
                  <span className="tabular-nums text-muted">{i + 1}</span>
                  <span className="truncate text-ink-2">{t}</span>
                  <span className="flex items-center gap-1.5">
                    <motion.span
                      className="h-1.5 rounded-full bg-accent/60"
                      initial={{ width: 0 }}
                      animate={{ width: min * 2.4 }}
                      transition={{ delay: 0.2 + i * 0.1, duration: 0.6, ease: EASE }}
                    />
                    <span className="text-[12px] tabular-nums text-muted">{min}′</span>
                  </span>
                </li>
              ))}
            </ol>
          </motion.div>
        )}
      </div>

      {r > 4 && (
        <motion.div
          {...rise}
          className="flex items-center gap-2.5 border-t border-line bg-paper/60 px-5 py-3 text-[12.5px] text-ink-2"
        >
          <AppTag app="calendar" />
          Atașată la invitația de joi, vizibilă doar pentru echipă.
        </motion.div>
      )}
    </div>
  )
}
