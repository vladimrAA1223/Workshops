import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { DEMOS } from '../data'
import { OrbMark } from './ClaudeOrb'
import { EASE } from '../lib'

const LINKS = [{ id: 'fde', label: 'Rolul FDE' }, ...DEMOS.map((d) => ({ id: d.id, label: d.nav }))]

export function Nav() {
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
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-35% 0px -60% 0px' },
    )
    ;['top', ...LINKS.map((l) => l.id)].forEach((id) => {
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
        className={`relative block whitespace-nowrap rounded-full px-3 py-1.5 text-[13.5px] transition-colors ${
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
        <span className="relative">{l.label}</span>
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
        <nav className="hidden flex-1 justify-center lg:flex" aria-label="Demo-uri">
          <ul className="flex items-center gap-0.5">{LINKS.map((l) => link(l, false))}</ul>
        </nav>
        <div className="ml-auto flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-[12.5px] text-ink-2 lg:ml-0">
          <span className="size-1.5 rounded-full bg-keep" />
          Sesiune live
        </div>
      </div>
      <nav className="no-scrollbar overflow-x-auto border-t border-line/70 lg:hidden" aria-label="Demo-uri">
        <ul className="flex w-max gap-0.5 px-3 py-2">{LINKS.map((l) => link(l, true))}</ul>
      </nav>
    </header>
  )
}

export function Hero() {
  const reduce = useReducedMotion()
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
      <div className="mx-auto grid max-w-[1240px] items-end gap-12 px-4 pb-20 pt-14 md:px-8 md:pb-28 md:pt-24 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16">
        <div>
          <motion.h1
            {...rise(0)}
            className="max-w-[13ch] font-display text-[clamp(2.75rem,6.6vw,5.5rem)] font-semibold leading-[0.96] tracking-[-0.042em] text-balance"
          >
            Șase sarcini reale. Rezolvate live, cu Claude.
          </motion.h1>
          <motion.p {...rise(1)} className="mt-7 max-w-[54ch] text-[17px] leading-[1.65] text-ink-2 md:text-lg">
            Monitorizare, rapoarte, audit, propuneri, design și mailul către client. Pe materialul pe care echipa îl lucrează în fiecare săptămână, cu cifrele reale.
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
            <span className="text-[12.5px] text-muted">6 demo-uri, în ordine</span>
          </div>
          <ol className="space-y-0.5">
            {DEMOS.map((d) => (
              <li key={d.id}>
                <a
                  href={`#${d.id}`}
                  className="group grid grid-cols-[28px_minmax(0,1fr)] gap-3 rounded-2xl px-4 py-3 transition-colors hover:bg-paper"
                >
                  <span className="pt-[3px] font-display text-[13px] font-medium tabular-nums text-muted group-hover:text-ink">
                    {d.n}
                  </span>
                  <span className="min-w-0">
                    <span className="flex items-baseline justify-between gap-3">
                      <span className="truncate text-[14.5px] font-medium text-ink">{d.title}</span>
                      <span className="hidden shrink-0 text-[12px] text-muted sm:inline">{d.client}</span>
                    </span>
                    <span className="mt-0.5 block truncate text-[13px] text-muted">{d.short}</span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </motion.div>
      </div>
    </section>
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
    </section>
  )
}

export function DemoSection({ demo, children }) {
  return (
    <section id={demo.id} className="scroll-mt-24 border-t border-line lg:scroll-mt-20">
      <div className="mx-auto max-w-[1240px] px-4 py-20 md:px-8 md:py-24">
        <header className="mb-10 grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
          <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 md:gap-x-7">
            <span className="font-display text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.02] tracking-[-0.035em] text-line-strong tabular-nums">
              {demo.n}
            </span>
            <div>
              <h2 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
                {demo.title}
              </h2>
              <p className="mt-4 max-w-[62ch] text-[16px] leading-[1.65] text-ink-2">{demo.lede}</p>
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
        {children}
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
        <p>Toate datele rulează local, în browser. Nimic nu pleacă din această pagină.</p>
      </div>
    </footer>
  )
}
