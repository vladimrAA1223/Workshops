import { useState } from 'react'
import { motion } from 'framer-motion'
import { CONNECTORS, CONNECTOR_KINDS, DEMOS, NEXT_STEP, PACKS, PROJECTS_GUIDE } from '../data'
import { AppTag } from './apps'
import { OrbMark } from './ClaudeOrb'
import { EASE } from '../lib'
import { fmtMinutes } from '../progress'

const DEMO = Object.fromEntries(DEMOS.map((d) => [d.id, d]))
const PACK = Object.fromEntries(PACKS.map((p) => [p.id, p]))

export const KIND_TONE = {
  conector: 'bg-keep-soft text-keep',
  inclus: 'bg-accent-soft text-accent',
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
            <a
              href="/conectori"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-[14px] font-medium text-white shadow-lift transition-colors hover:bg-[#262f45]"
            >
              Toți conectorii, demo cu demo →
            </a>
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

/** Ghidul de la final: ce e un proiect Claude, proiectul master al agenției și proiectele client. */
export function ProjectsGuideSection() {
  const g = PROJECTS_GUIDE
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(g.template)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="proiecte" className="scroll-mt-28 border-t border-line xl:scroll-mt-20">
      <div className="mx-auto max-w-[1240px] px-4 py-20 md:px-8 md:py-28">
        <p className="text-[13px] font-medium text-muted">Ghid</p>
        <h2 className="mt-3 max-w-[20ch] font-display text-[clamp(2.2rem,4.4vw,3.6rem)] font-semibold leading-[1] tracking-[-0.04em]">
          Proiectele Claude: un master pentru agenție, câte unul pentru fiecare client
        </h2>

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <h3 className="text-[15px] font-semibold text-ink">Ce e un proiect</h3>
            <dl className="mt-4 space-y-4">
              {g.what.map(([k, v]) => (
                <div key={k}>
                  <dt className="font-display text-[18px] font-semibold tracking-[-0.015em]">{k}</dt>
                  <dd className="mt-1 text-[14.5px] leading-relaxed text-ink-2">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <motion.div {...rise()} className="rounded-[26px] border border-line bg-surface p-5 shadow-panel md:p-6">
            <div className="rounded-2xl bg-ink p-5 text-white">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <OrbMark size={22} />
                  <span className="font-display text-[19px] font-semibold tracking-[-0.02em]">{g.master.name}</span>
                </div>
                <span className="rounded-full bg-white/10 px-2.5 py-1 text-[12px] font-medium text-white/80">{g.master.who}</span>
              </div>
              <ul className="mt-3 grid gap-x-4 gap-y-1 sm:grid-cols-2">
                {g.master.files.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-[13px] text-white/80">
                    <span className="size-1.5 shrink-0 rounded-full bg-white/50" />
                    {f}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[12.5px] text-white/60">Pentru: {g.master.use}</p>
            </div>

            <div className="my-3 flex items-center justify-center gap-2 text-center text-[12px] text-muted">
              <span className="h-px flex-1 bg-line" />
              regulile de bază se copiază în fiecare proiect client
              <span className="h-px flex-1 bg-line" />
            </div>

            <ul className="grid gap-2 sm:grid-cols-3">
              {g.clients.map((c) => (
                <li key={c.name} className="rounded-2xl bg-paper p-4 ring-1 ring-line">
                  <div className="text-[12px] text-muted">Proiect client</div>
                  <div className="text-[15px] font-semibold text-ink">{c.name}</div>
                  <ul className="mt-2 space-y-1">
                    {c.files.map((f) => (
                      <li key={f} className="text-[12.5px] leading-snug text-ink-2">
                        · {f}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[12.5px] leading-snug text-muted">{g.link}</p>
          </motion.div>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h3 className="text-[15px] font-semibold text-ink">Ce intră unde</h3>
            <table className="mt-4 w-full border-collapse text-left text-[14px]">
              <tbody>
                {g.split.map(([what, where, detail]) => (
                  <tr key={what} className="border-b border-line">
                    <td className="py-3 pr-3 align-top font-medium text-ink">{what}</td>
                    <td className="py-3 pr-3 align-top">
                      <span
                        className={`whitespace-nowrap rounded-full px-2 py-0.5 text-[12px] font-semibold ${
                          where === 'master' ? 'bg-ink text-white' : 'bg-accent-soft text-accent'
                        }`}
                      >
                        {where === 'master' ? 'Master' : 'Client'}
                      </span>
                    </td>
                    <td className="py-3 align-top text-ink-2">{detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div>
            <h3 className="text-[15px] font-semibold text-ink">Ce câștigați</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {g.benefits.map(([k, v], i) => (
                <motion.li key={k} {...rise(i)} className="rounded-2xl border border-line bg-surface p-4">
                  <div className="text-[14.5px] font-semibold text-ink">{k}</div>
                  <p className="mt-1 text-[13.5px] leading-snug text-ink-2">{v}</p>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <h3 className="text-[15px] font-semibold text-ink">Cum le folosiți, pas cu pas</h3>
            <ol className="mt-4 space-y-3">
              {g.steps.map(([k, v], i) => (
                <motion.li key={k} {...rise(i)} className="grid grid-cols-[32px_minmax(0,1fr)] gap-3">
                  <span className="grid size-8 place-items-center rounded-full bg-ink text-[13px] font-semibold text-white">{i + 1}</span>
                  <div className="pt-1">
                    <div className="text-[15px] font-semibold text-ink">{k}</div>
                    <p className="mt-0.5 text-[14px] leading-relaxed text-ink-2">{v}</p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
          <div>
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-[15px] font-semibold text-ink">Instrucțiuni de pornire pentru un proiect client</h3>
              <button
                type="button"
                onClick={copy}
                className="shrink-0 rounded-full border border-line-strong bg-surface px-3.5 py-1.5 text-[12.5px] font-medium text-ink transition-colors hover:border-ink/40"
              >
                {copied ? 'Copiat' : 'Copiază'}
              </button>
            </div>
            <pre className="mt-4 whitespace-pre-wrap rounded-2xl bg-ink p-5 font-sans text-[13.5px] leading-relaxed text-white/85">{g.template}</pre>
            <a
              href="/conectori"
              className="mt-4 inline-block text-[14px] font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink"
            >
              Ce conectori trebuie pentru fiecare demo →
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
