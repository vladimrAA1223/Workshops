import { motion } from 'framer-motion'
import { CONNECTORS, CONNECTOR_KINDS, DEMOS, NEXT_STEP, PACKS } from '../data'
import { AppTag } from './apps'
import { OrbMark } from './ClaudeOrb'
import { EASE } from '../lib'
import { fmtMinutes } from '../progress'

const DEMO = Object.fromEntries(DEMOS.map((d) => [d.id, d]))
const PACK = Object.fromEntries(PACKS.map((p) => [p.id, p]))

const KIND_TONE = {
  conector: 'bg-keep-soft text-keep',
  export: 'bg-paper text-ink-2 ring-1 ring-line',
  integrare: 'bg-check-soft text-check',
}

const rise = (i = 0) => ({
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.5, delay: i * 0.05, ease: EASE },
})

/** Ce aplicații se leagă de Claude, ce face Claude în fiecare și cui îi folosește. */
export function ConnectorsSection() {
  return (
    <section id="conectori" className="scroll-mt-28 border-t border-line xl:scroll-mt-20">
      <div className="mx-auto max-w-[1240px] px-4 py-20 md:px-8 md:py-24">
        <header className="mb-10 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-16">
          <div>
            <p className="text-[13px] font-medium text-muted">Ce ați văzut în culise</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
              Conectorii și unde se aplică
            </h2>
            <p className="mt-4 max-w-[60ch] text-[16px] leading-[1.65] text-ink-2">
              Claude nu cere un sistem nou. Se leagă de aplicațiile pe care echipa le folosește deja și lucrează acolo unde e informația.
            </p>
          </div>
          <dl className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {Object.entries(CONNECTOR_KINDS).map(([k, v]) => (
              <div key={k} className="flex items-start gap-3">
                <dt className={`shrink-0 rounded-full px-2.5 py-1 text-[12px] font-semibold ${KIND_TONE[k]}`}>{v.label}</dt>
                <dd className="pt-0.5 text-[13.5px] leading-snug text-ink-2">{v.note}</dd>
              </div>
            ))}
          </dl>
        </header>

        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {CONNECTORS.map((c, i) => (
            <motion.li key={c.app} {...rise(i)} className="flex flex-col rounded-[20px] border border-line bg-surface p-5">
              <div className="flex items-center justify-between gap-2">
                <AppTag app={c.app} />
                <span className={`rounded-full px-2 py-0.5 text-[11.5px] font-semibold ${KIND_TONE[c.kind]}`}>
                  {CONNECTOR_KINDS[c.kind].label}
                </span>
              </div>
              <h3 className="mt-3 text-[15.5px] font-semibold text-ink">{c.name}</h3>
              <p className="mt-1 flex-1 text-[13.5px] leading-snug text-ink-2">{c.does}</p>
              <div className="mt-4 border-t border-line pt-3">
                <div className="flex flex-wrap gap-1">
                  {c.teams.map((t) => (
                    <span key={t} className="rounded-full bg-paper px-2 py-0.5 text-[11.5px] font-medium text-ink-2">
                      {PACK[t].role}
                    </span>
                  ))}
                </div>
                <div className="mt-2 text-[12px] text-muted">
                  În demo-urile{' '}
                  {c.demos.map((id, j) => (
                    <span key={id}>
                      {j > 0 && ', '}
                      <a href={`#${id}`} className="font-medium text-ink-2 underline decoration-line-strong underline-offset-2 hover:text-ink">
                        {DEMO[id].n}
                      </a>
                    </span>
                  ))}
                </div>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** Încheierea: un proiect Claude per client, gata de pornire, cu toate departamentele. */
export function NextStepSection() {
  const { how, project, plan } = NEXT_STEP
  const hours = DEMOS.reduce((s, d) => s + (d.manual ?? 0), 0)
  return (
    <section id="pasul-urmator" className="scroll-mt-28 border-t border-line bg-ink text-white xl:scroll-mt-20">
      <div className="mx-auto max-w-[1240px] px-4 py-20 md:px-8 md:py-28">
        <p className="text-[13px] font-medium text-white/60">Pasul următor</p>
        <h2 className="mt-3 max-w-[18ch] font-display text-[clamp(2.4rem,5vw,4rem)] font-semibold leading-[0.98] tracking-[-0.04em]">
          Un proiect Claude pentru fiecare client
        </h2>
        <p className="mt-5 max-w-[60ch] text-[17px] leading-[1.65] text-white/75">
          Tot ce ați văzut azi, într-un singur loc pentru fiecare client. Proiectul ține minte contextul, iar fiecare departament lucrează în el, de la primul raport la ultima ședință.
        </p>

        <ol className="mt-10 grid gap-6 sm:grid-cols-3">
          {how.map(([t, d], i) => (
            <motion.li key={t} {...rise(i)}>
              <span className="grid size-8 place-items-center rounded-full bg-white text-[13px] font-semibold text-ink">{i + 1}</span>
              <div className="mt-3 text-[16px] font-semibold">{t}</div>
              <p className="mt-1 text-[14.5px] leading-relaxed text-white/70">{d}</p>
            </motion.li>
          ))}
        </ol>

        <motion.div {...rise()} className="mt-14 overflow-hidden rounded-[26px] bg-paper text-ink shadow-panel">
          <div className="flex flex-wrap items-center gap-3 border-b border-line bg-surface px-5 py-4">
            <OrbMark size={26} />
            <div className="min-w-0">
              <div className="text-[12px] text-muted">Proiect Claude</div>
              <div className="font-display text-[20px] font-semibold tracking-[-0.02em]">Claude {project.name}</div>
            </div>
            <span className="ml-auto rounded-full bg-keep-soft px-3 py-1 text-[12.5px] font-semibold text-keep">
              Pregătit, cu toate departamentele
            </span>
          </div>
          <div className="grid lg:grid-cols-[0.8fr_1.2fr]">
            <div className="border-b border-line p-5 lg:border-b-0 lg:border-r">
              <div className="text-[12.5px] font-semibold text-ink-2">Ce știe proiectul</div>
              <ul className="mt-2 space-y-1.5">
                {project.files.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-[13.5px] text-ink">
                    <span className="size-1.5 rounded-full bg-accent" />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-5 text-[12.5px] font-semibold text-ink-2">Conectat la</div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {project.connectors.map((a) => (
                  <AppTag key={a} app={a} />
                ))}
              </div>
            </div>
            <div className="p-5">
              <div className="text-[12.5px] font-semibold text-ink-2">Fiecare departament îl întreabă</div>
              <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                {project.teams.map(([team, q]) => (
                  <li key={team} className="rounded-2xl bg-surface p-3.5 ring-1 ring-line">
                    <div className="text-[12px] font-semibold text-accent">{team}</div>
                    <div className="mt-1 text-[14px] leading-snug text-ink">„{q}”</div>
                  </li>
                ))}
              </ul>
              <div className="mt-3 rounded-2xl bg-accent-soft p-4">
                <div className="text-[13px] font-semibold text-ink">{project.role}</div>
                <p className="mt-1 text-[13.5px] leading-snug text-ink-2">{project.partner}</p>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <motion.div {...rise()}>
            <div className="font-display text-[clamp(3rem,7vw,5.5rem)] font-semibold leading-none tracking-[-0.04em]">
              ~{fmtMinutes(hours)}
            </div>
            <p className="mt-3 max-w-[40ch] text-[16px] leading-snug text-white/75">
              de muncă de mână în cele {DEMOS.length} sarcini de azi. Ele revin în fiecare lună, la fiecare client.
            </p>
            <p className="mt-6 max-w-[46ch] text-[15px] leading-relaxed text-white/60">
              Și contează când porniți: proiectul învață din fiecare decizie notată în jurnal. Echipa care începe acum are, peste trei luni, un context pe care nu îl mai poate recupera cine începe atunci.
            </p>
          </motion.div>
          <ol className="space-y-3">
            {plan.map(([when, what], i) => (
              <motion.li
                key={when}
                {...rise(i)}
                className="grid grid-cols-[104px_minmax(0,1fr)] gap-4 rounded-2xl border border-white/12 bg-white/[0.04] px-5 py-4"
              >
                <span className="text-[13px] font-semibold text-white/60">{when}</span>
                <span className="text-[14.5px] leading-snug text-white/85">{what}</span>
              </motion.li>
            ))}
            <li className="pt-2 text-[12.5px] text-white/45">Proiectele partajate cu toată echipa cer Claude Team sau Enterprise.</li>
          </ol>
        </div>
      </div>
    </section>
  )
}
