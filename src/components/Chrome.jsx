import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { DEMOS, PACKS, packOf } from '../data'
import { OrbMark } from './ClaudeOrb'
import { DemoContext } from './Transformation'
import { Check, Ring, useSessionStats } from './Progress'
import { EASE, fmt } from '../lib'
import { fmtMinutes } from '../progress'

export const packAnchor = (p) => `pachet-${p.id}`

const LINKS = [
  { id: 'fde', label: 'Rolul FDE' },
  { id: 'incearca', label: 'Încearcă' },
  ...PACKS.map((p) => ({ id: packAnchor(p), label: p.role, pack: p })),
  { id: 'conectori', label: 'Conectori' },
  { id: 'exercitii', label: 'Exerciții' },
  { id: 'pasul-urmator', label: 'Pasul următor' },
  { id: 'proiecte', label: 'Proiecte' },
]

// Secțiunea vizibilă → linkul din meniu: un demo aprinde pachetul lui.
const linkFor = (id) => {
  const p = packOf(id.replace(/^pachet-/, ''))
  return p ? packAnchor(p) : id
}

function PackCount({ pack, progress }) {
  const done = pack.items.filter((d) => progress[d.id]).length
  if (done === pack.items.length) return <Check className="size-3.5" />
  return (
    <span className="text-[11.5px] tabular-nums text-muted">
      {done}/{pack.items.length}
    </span>
  )
}

export function Nav() {
  const { progress, count, total, next } = useSessionStats()
  const [active, setActive] = useState('top')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(linkFor(e.target.id))),
      { rootMargin: '-35% 0px -60% 0px' },
    )
    ;['top', ...LINKS.map((l) => l.id), ...DEMOS.map((d) => d.id)].forEach((id) => {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [])

  const link = (l, compact) => (
    <li key={l.id}>
      <a
        href={`#${l.id}`}
        aria-current={active === l.id ? 'true' : undefined}
        className={`relative block whitespace-nowrap rounded-full px-2.5 py-1.5 text-[13.5px] transition-colors ${
          active === l.id ? 'text-ink' : 'text-ink-2 hover:text-ink'
        }`}
      >
        {active === l.id && (
          <motion.span
            layoutId={compact ? 'nav-pill-m' : 'nav-pill'}
            className="absolute inset-0 rounded-full border border-line bg-surface shadow-lift"
            transition={{ type: 'spring', stiffness: 420, damping: 36 }}
          />
        )}
        <span className="relative flex items-center gap-1.5">
          {l.label}
          {l.pack && <PackCount pack={l.pack} progress={progress} />}
        </span>
      </a>
    </li>
  )

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-[background-color,border-color] duration-300 ${
        scrolled ? 'border-line bg-paper/85 backdrop-blur-md' : 'border-transparent bg-paper'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1240px] items-center gap-6 px-4 md:px-8">
        <a href="#top" className="flex shrink-0 items-center gap-2.5" aria-label="Atelier, înapoi sus">
          <OrbMark size={22} />
          <span className="font-display text-[19px] font-semibold tracking-[-0.02em]">Atelier</span>
        </a>
        <nav className="hidden flex-1 justify-center xl:flex" aria-label="Demo-uri">
          <ul className="flex items-center">{LINKS.map((l) => link(l, false))}</ul>
        </nav>
        <a
          href={next ? `#${next.id}` : '#exercitii'}
          title={next ? `Următorul demo: ${next.title}` : 'Toate demo-urile au rulat'}
          className="ml-auto flex shrink-0 items-center gap-2 rounded-full border border-line bg-surface py-1.5 pl-2 pr-3 text-[12.5px] text-ink-2 transition-colors hover:border-line-strong hover:text-ink xl:ml-0"
        >
          <Ring value={count / total} />
          <span className="tabular-nums">
            <span className="font-semibold text-ink">{count}</span>/{total} rulate
          </span>
        </a>
      </div>
      <nav className="no-scrollbar overflow-x-auto border-t border-line/70 xl:hidden" aria-label="Demo-uri">
        <ul className="flex w-max gap-0.5 px-3 py-2">{LINKS.map((l) => link(l, true))}</ul>
      </nav>
    </header>
  )
}

export function Hero() {
  const reduce = useReducedMotion()
  const { progress, count, total } = useSessionStats()
  const rise = (i) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay: 0.08 * i, ease: EASE },
        }

  return (
    <section id="top" className="relative">
      <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-4 pb-20 pt-14 md:px-8 md:pb-28 md:pt-20 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16">
        <div>
          <motion.h1
            {...rise(0)}
            className="max-w-[13ch] font-display text-[clamp(2.75rem,6.6vw,5.5rem)] font-semibold leading-[0.96] tracking-[-0.042em] text-balance"
          >
            Sarcinile voastre reale. Rezolvate live, cu Claude.
          </motion.h1>
          <motion.p {...rise(1)} className="mt-7 max-w-[54ch] text-[17px] leading-[1.65] text-ink-2 md:text-lg">
            {DEMOS.length} sarcini din săptămâna agenției, în {PACKS.length} pachete, pe roluri: {PACKS.map((p) => p.role.toLowerCase()).join(', ').replace(/, ([^,]*)$/, ' și $1')}. Fiecare rulează live, pe materialul echipei, cu tot ce face Claude în fundal la vedere.
          </motion.p>
          <motion.div {...rise(2)} className="mt-9 flex flex-wrap gap-3">
            <a
              href="#filtrare"
              className="inline-flex items-center rounded-full bg-ink px-5 py-3 text-[14.5px] font-medium text-white shadow-lift transition-colors hover:bg-[#262f45]"
            >
              Începe cu primul demo
            </a>
            <a
              href="#fde"
              className="inline-flex items-center rounded-full border border-line-strong bg-surface px-5 py-3 text-[14.5px] font-medium text-ink transition-colors hover:border-ink/40"
            >
              Ce face un FDE
            </a>
          </motion.div>
        </div>

        <motion.div {...rise(3)} className="rounded-[26px] border border-line bg-surface p-2 shadow-panel">
          <div className="flex items-center justify-between px-4 pb-3 pt-3">
            <div className="flex items-center gap-2.5">
              <OrbMark size={18} />
              <span className="text-[14px] font-semibold">Sesiunea de azi</span>
            </div>
            <span className="text-[12.5px] tabular-nums text-muted">
              {count ? `${count} din ${total} rulate` : `${total} demo-uri, în ordine`}
            </span>
          </div>
          {PACKS.map((p) => (
            <TocPack key={p.id} pack={p} progress={progress} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function TocPack({ pack, progress }) {
  return (
    <div className="border-t border-line pb-1.5 first-of-type:border-t-0">
      <a href={`#${packAnchor(pack)}`} className="flex items-center gap-2.5 px-4 pb-1.5 pt-3 hover:text-ink">
        <span className="grid size-5 place-items-center rounded-full bg-ink text-[11px] font-semibold text-white">{pack.n}</span>
        <span className="text-[13px] font-semibold text-ink">{pack.role}</span>
        <span className="ml-auto">
          <PackCount pack={pack} progress={progress} />
        </span>
      </a>
      <ol>
        {pack.items.map((d) => (
          <li key={d.id}>
            <a
              href={`#${d.id}`}
              className="group grid grid-cols-[24px_minmax(0,1fr)_auto] items-center gap-3 rounded-xl px-4 py-[7px] transition-colors hover:bg-paper"
            >
              {progress[d.id] ? (
                <Check className="size-[18px]" />
              ) : (
                <span className="font-display text-[12.5px] font-medium tabular-nums text-muted group-hover:text-ink">{d.n}</span>
              )}
              <span className="truncate text-[14px] font-medium text-ink">{d.title}</span>
              <span className="hidden text-[12px] text-muted sm:inline">{d.client}</span>
            </a>
          </li>
        ))}
      </ol>
    </div>
  )
}

const PRACTICE = [
  { term: 'Cercetare', text: 'Competitori, piață și context, adunate din surse și puse în ordine.' },
  { term: 'Analiză', text: 'Monitorizări filtrate și cifre recalculate din datele brute, nu copiate.' },
  { term: 'Raportare', text: 'Rapoarte verificate față de date și față de brief, înainte să plece.' },
  { term: 'Producție', text: 'Texte, infografice și mailuri gata de editat de echipă.' },
]

export function Intro() {
  return (
    <section id="fde" className="scroll-mt-28 border-t border-line">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-4 py-20 md:px-8 md:py-28 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <h2 className="max-w-[14ch] font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
          Ce face un forward-deployed engineer
        </h2>
        <div>
          <p className="max-w-[62ch] text-[17px] leading-[1.7] text-ink-2">
            <span className="text-ink">
              Un forward-deployed engineer este specialistul în AI care lucrează din interiorul echipei, pe sarcinile ei reale.
            </span>{' '}
            Nu vine cu o unealtă și pleacă: stă lângă oameni, preia munca grea de date și text, verifică fiecare cifră și lasă în urmă un mod de lucru pe care echipa îl poate continua singură.
          </p>
          <dl className="mt-10 grid border-t border-line sm:grid-cols-2">
            {PRACTICE.map((p, i) => (
              <div
                key={p.term}
                className={`border-b border-line py-5 sm:pr-8 ${i % 2 === 1 ? 'sm:border-l sm:pl-8 sm:pr-0' : ''}`}
              >
                <dt className="font-display text-[19px] font-semibold tracking-[-0.02em]">{p.term}</dt>
                <dd className="mt-1.5 text-[14.5px] leading-relaxed text-ink-2">{p.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="mx-auto max-w-[1240px] px-4 pb-20 md:px-8 md:pb-28">
        <div className="grid gap-10 rounded-[26px] border border-line bg-surface p-6 shadow-panel md:p-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <OrbMark size={28} />
            <h3 className="mt-5 max-w-[14ch] font-display text-[clamp(1.6rem,2.6vw,2.15rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
              Claude, ca FDE al echipei voastre
            </h3>
          </div>
          <div>
            <p className="max-w-[62ch] text-[16.5px] leading-[1.7] text-ink-2">
              În sesiunea de azi, Claude joacă acest rol. Nu e o unealtă nouă de învățat: lucrează pe materialul pe care îl aveți deja, în pașii pe care îi faceți deja, și arată de fiecare dată cum a ajuns la rezultat.
            </p>
            <ol className="mt-8 grid gap-6 sm:grid-cols-3">
              {CLAUDE_STEPS.map((s, i) => (
                <li key={s.term}>
                  <span className="grid size-7 place-items-center rounded-full bg-accent-soft text-[12.5px] font-semibold text-accent tabular-nums">
                    {i + 1}
                  </span>
                  <div className="mt-3 text-[15px] font-semibold text-ink">{s.term}</div>
                  <p className="mt-1 text-[14px] leading-relaxed text-ink-2">{s.text}</p>
                </li>
              ))}
            </ol>
            <p className="mt-8 border-t border-line pt-5 text-[14.5px] leading-relaxed text-ink-2">
              Mai întâi un exercițiu scurt: cum ați rezolva voi o sarcină. Apoi demo-urile, în {PACKS.length} pachete pe roluri: {PACKS.map((p) => p.role.toLowerCase()).join(', ').replace(/, ([^,]*)$/, ' și $1')}. La fiecare, banda „În culise” arată pe scurt ce face Claude în fundal: ce aplicație deschide și ce decide. La final, ultimele două exerciții, ca să vedem ce s-a schimbat.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

const CLAUDE_STEPS = [
  { term: 'Primește materialul real', text: 'Exportul, raportul, brief-ul sau propunerea, așa cum sunt.' },
  { term: 'Face munca grea', text: 'Citește, numără, recalculează și verifică, cu motivul scris pentru fiecare decizie.' },
  { term: 'Echipa decide', text: 'Rezultatul e o propunere: voi îl verificați, îl ajustați și îl trimiteți.' },
]

export function DemoSection({ demo, pack, children }) {
  const { progress } = useSessionStats()
  const done = progress[demo.id]
  return (
    <section id={demo.id} className="scroll-mt-28 border-t border-line xl:scroll-mt-20">
      <div className="mx-auto max-w-[1240px] px-4 py-20 md:px-8 md:py-24">
        <header className="mb-12 grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
          <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 md:gap-x-7">
            <span className="font-display text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.02] tracking-[-0.035em] text-line-strong tabular-nums">
              {demo.n}
            </span>
            <div>
              {pack && (
                <a
                  href={`#${packAnchor(pack)}`}
                  className="mb-3 inline-flex items-center gap-2 rounded-full border border-line bg-surface py-1 pl-1 pr-3 text-[12.5px] font-medium text-ink-2 hover:border-line-strong"
                >
                  <span className="grid size-5 place-items-center rounded-full bg-ink text-[11px] font-semibold text-white">{pack.n}</span>
                  {pack.role} · {pack.items.indexOf(demo) + 1} din {pack.items.length}
                </a>
              )}
              <h2 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
                {demo.title}
              </h2>
              <p className="mt-4 max-w-[62ch] text-[16px] leading-[1.65] text-ink-2">{demo.lede}</p>
              {demo.gain && (
                <p className="mt-4 flex max-w-[62ch] items-start gap-2.5 text-[15px] font-medium leading-snug text-ink">
                  <span className="mt-px shrink-0 rounded-md bg-keep-soft px-1.5 py-0.5 text-[12px] font-semibold text-keep">Ce câștigați</span>
                  {demo.gain}
                </p>
              )}
            </div>
          </div>
          <dl className="grid grid-cols-3 gap-x-6 gap-y-1 pl-[calc(2.4ch+1.25rem)] text-[13px] md:pl-0 lg:grid-cols-1 lg:gap-y-3 lg:text-right">
            {[
              ['Client', demo.client],
              ['Perioadă', demo.period],
              ['Sursă', demo.source],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-muted">{k}</dt>
                <dd className="font-medium text-ink">{v}</dd>
              </div>
            ))}
          </dl>
        </header>

        <div className="mb-10 grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-10">
          <div>
            <h3 className="text-[14px] font-semibold text-ink">Cum se întâmplă</h3>
            <ol className="mt-4 space-y-4">
              {demo.how.map((step, i) => (
                <li key={i} className="grid grid-cols-[28px_minmax(0,1fr)] gap-3">
                  <span className="grid size-7 place-items-center rounded-full border border-line-strong bg-surface text-[12.5px] font-semibold tabular-nums text-ink-2">
                    {i + 1}
                  </span>
                  <p className="pt-[3px] text-[15px] leading-[1.6] text-ink-2">{step}</p>
                </li>
              ))}
            </ol>
          </div>
          <aside className="flex flex-col justify-between gap-6 rounded-[22px] border border-accent/15 bg-accent-soft/70 p-6 md:p-7">
            <div>
              <p className="font-display text-[clamp(1.35rem,2.1vw,1.7rem)] font-semibold leading-[1.18] tracking-[-0.025em] text-ink text-balance">
                {demo.hook.line}
              </p>
              <p className="mt-3 text-[14.5px] leading-relaxed text-ink-2">{demo.hook.sub}</p>
            </div>
            {done ? (
              <p className="flex items-center gap-2.5 text-[13.5px] font-medium text-ink">
                <Check className="size-6" />
                Rulat în {fmt(done.seconds, 1)} s, în loc de ~{fmtMinutes(demo.manual)} de mână.
              </p>
            ) : (
              <p className="flex items-center gap-2.5 text-[13.5px] font-medium text-ink">
                <span className="grid size-6 place-items-center rounded-full bg-ink text-white">
                  <svg viewBox="0 0 16 16" className="size-3" fill="currentColor" aria-hidden="true">
                    <path d="M4.5 2.9v10.2c0 .6.66.97 1.17.65l8.1-5.1a.77.77 0 0 0 0-1.3l-8.1-5.1A.77.77 0 0 0 4.5 2.9Z" />
                  </svg>
                </span>
                Încercați: apăsați Rulează mai jos.
              </p>
            )}
          </aside>
        </div>

        <DemoContext.Provider value={demo}>{children}</DemoContext.Provider>
      </div>
    </section>
  )
}

/** Începutul unui pachet: pentru cine e, ce problemă rezolvă și ce câștigă echipa, apoi demo-urile lui. */
export function PackIntro({ pack }) {
  const { progress } = useSessionStats()
  const manual = pack.items.reduce((s, d) => s + (d.manual ?? 0), 0)
  return (
    <section id={packAnchor(pack)} className="scroll-mt-28 border-t border-line bg-ink text-white xl:scroll-mt-20">
      <div className="mx-auto max-w-[1240px] px-4 py-16 md:px-8 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.95fr] lg:gap-16">
          <div>
            <p className="flex items-center gap-3 text-[13px] font-medium text-white/60">
              <span className="grid size-7 place-items-center rounded-full bg-white text-[13px] font-semibold text-ink">{pack.n}</span>
              Pachetul {pack.n} din {PACKS.length} · {pack.who}
            </p>
            <h2 className="mt-5 font-display text-[clamp(2.4rem,5vw,4rem)] font-semibold leading-[0.98] tracking-[-0.04em]">
              {pack.role}
            </h2>
            <p className="mt-3 max-w-[22ch] font-display text-[clamp(1.35rem,2.2vw,1.8rem)] font-medium leading-[1.15] tracking-[-0.02em] text-white/70">
              {pack.title}
            </p>
            <p className="mt-6 max-w-[58ch] text-[16.5px] leading-[1.7] text-white/75">{pack.problem}</p>
          </div>

          <div className="lg:pt-12">
            <h3 className="text-[13px] font-semibold text-white/60">Ce câștigă echipa</h3>
            <ul className="mt-4 space-y-4">
              {pack.gains.map(([term, text]) => (
                <li key={term} className="grid grid-cols-[22px_minmax(0,1fr)] gap-3">
                  <span className="mt-0.5 grid size-[22px] place-items-center rounded-full bg-keep text-white">
                    <svg viewBox="0 0 16 16" className="size-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M3.5 8.5l3 3 6-7" />
                    </svg>
                  </span>
                  <p className="text-[15.5px] leading-snug text-white/75">
                    <span className="font-semibold text-white">{term}.</span> {text}
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-7 rounded-2xl border border-white/12 bg-white/[0.05] px-5 py-4 text-[14.5px] leading-snug text-white/75">
              <span className="font-display text-[26px] font-semibold tracking-[-0.02em] text-white">~{fmtMinutes(manual)}</span>
              <br />
              de muncă de mână în aceste {pack.items.length} sarcini. Cu Claude, câteva secunde fiecare.
            </p>
          </div>
        </div>

        <ol className="mt-12 grid gap-2 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(200px,1fr))]">
          {pack.items.map((d) => (
            <li key={d.id}>
              <a
                href={`#${d.id}`}
                className="flex h-full flex-col rounded-2xl border border-white/12 bg-white/[0.04] p-4 transition-colors hover:border-white/30 hover:bg-white/[0.08]"
              >
                <span className="flex items-center justify-between">
                  <span className="font-display text-[20px] font-semibold tabular-nums text-white/45">{d.n}</span>
                  {progress[d.id] && <Check className="size-5" />}
                </span>
                <span className="mt-1 block text-[15px] font-semibold leading-snug">{d.title}</span>
                <span className="mt-1.5 block flex-1 text-[13px] leading-snug text-white/60">{d.gain}</span>
                <span className="mt-3 block text-[12px] text-white/45">
                  {d.client} · ~{fmtMinutes(d.manual)} de mână
                </span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-3 px-4 py-10 text-[13px] text-muted md:flex-row md:items-center md:justify-between md:px-8">
        <div className="flex items-center gap-2.5">
          <OrbMark size={16} />
          <span className="font-medium text-ink-2">Atelier</span>
          <span>Mediu de lucru pentru workshopul de AI</span>
        </div>
        <p>
          Demo-urile rulează local, în browser, în afară de verificarea live a vizualului, care trimite poza la Claude. Doar răspunsurile din sandbox se salvează în baza de date.{' '}
          <a href="/conectori" className="font-medium text-ink-2 underline decoration-line-strong underline-offset-4 hover:text-ink">
            Toți conectorii
          </a>
        </p>
      </div>
    </footer>
  )
}
