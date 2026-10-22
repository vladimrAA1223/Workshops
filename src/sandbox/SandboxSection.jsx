import { useState } from 'react'
import Sandbox from './Sandbox'
import Stats from './Stats'
import { OrbMark } from '../components/ClaudeOrb'

// Adresa publică de producție: deschisă fără cont. Adresele de deployment Vercel (workshops-xxxx-….vercel.app) cer login,
// așa că linkurile pentru participanți nu se construiesc din adresa pe care o are deschisă prezentatorul.
const PUBLIC_URL = (import.meta.env.VITE_PUBLIC_URL || 'https://workshops-xi.vercel.app').replace(/\/+$/, '')

const LINKS = [
  { path: '/sandbox', label: 'Primul exercițiu, înainte' },
  { path: '/sandbox/dupa', label: 'Ultimele două, după' },
]

/** Primul exercițiu, înainte de demo-uri. */
export function SandboxBefore() {
  return (
    <section id="incearca" className="scroll-mt-28 border-t border-line xl:scroll-mt-20">
      <div className="mx-auto max-w-[1240px] px-4 py-20 md:px-8 md:py-24">
        <header className="mb-10 grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 md:gap-x-7">
          <span className="font-display text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.02] tracking-[-0.035em] text-line-strong tabular-nums">
            Ex. 1
          </span>
          <div>
            <h2 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
              Înainte de demo-uri: cum ai face tu?
            </h2>
            <p className="mt-4 max-w-[62ch] text-[16px] leading-[1.65] text-ink-2">
              Un singur exercițiu, înainte să vedeți cum lucrează Claude. Alegeți 5 pași din 15, lipiți-i în ordine și rulați. Ultimele două exerciții vin după demo-uri, ca să vedem ce s-a schimbat.
            </p>
          </div>
        </header>
        <Sandbox part="inainte" afterHref="#filtrare" />
      </div>
    </section>
  )
}

/** Ultimele două exerciții, după demo-uri, plus linkurile și statistica pentru prezentator. */
export function SandboxAfter() {
  return (
    <section id="exercitii" className="scroll-mt-28 border-t border-line xl:scroll-mt-20">
      <div className="mx-auto max-w-[1240px] px-4 py-20 md:px-8 md:py-24">
        <header className="mb-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:items-end lg:gap-16">
          <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 md:gap-x-7">
            <span className="font-display text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.02] tracking-[-0.035em] text-line-strong tabular-nums">
              Ex. 2–3
            </span>
            <div>
              <h2 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
                După demo-uri: ultimele două exerciții
              </h2>
              <p className="mt-4 max-w-[62ch] text-[16px] leading-[1.65] text-ink-2">
                Unul pe datele voastre, unul pentru un client nou, fictiv. Același tip de exercițiu ca la început: alegeți 5 pași din 15 și rulați. La final vedeți scorul de dinainte lângă cel de după.
              </p>
            </div>
          </div>
          <ParticipantLinks />
        </header>
        <Sandbox part="dupa" />
        <div className="mt-8">
          <Stats />
        </div>
      </div>
    </section>
  )
}

function ParticipantLinks() {
  const [copied, setCopied] = useState(null)
  const copy = async (url) => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(url)
      setTimeout(() => setCopied(null), 1800)
    } catch {
      setCopied(null)
    }
  }
  return (
    <div className="rounded-[20px] border border-line bg-surface p-5">
      <div className="text-[13.5px] font-semibold text-ink">Linkuri separate pentru participanți</div>
      <p className="mt-1 text-[13px] leading-relaxed text-ink-2">
        Doar exercițiile, fără demo-uri și fără cont. Același nume leagă rezultatele de dinainte și de după.
      </p>
      <div className="mt-3 space-y-2">
        {LINKS.map((l) => {
          const url = `${PUBLIC_URL}${l.path}`
          return (
            <div key={l.path}>
              <div className="mb-1 text-[12px] text-muted">{l.label}</div>
              <div className="flex items-center gap-2">
                <code className="min-w-0 flex-1 truncate rounded-lg bg-paper px-3 py-2 font-sans text-[13px] text-ink">{url}</code>
                <button
                  type="button"
                  onClick={() => copy(url)}
                  className="shrink-0 rounded-full border border-line-strong px-3.5 py-2 text-[13px] font-medium text-ink hover:border-ink/40"
                >
                  {copied === url ? 'Copiat' : 'Copiază'}
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

/** Paginile separate /sandbox și /sandbox/dupa: fără demo-uri, fără statistică. */
export function SandboxPage({ part }) {
  const first = part === 'inainte'
  return (
    <div className="min-h-screen">
      <header className="border-b border-line">
        <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-4 px-4 md:px-8">
          <span className="flex items-center gap-2.5">
            <OrbMark size={22} />
            <span className="font-display text-[19px] font-semibold tracking-[-0.02em]">Atelier</span>
          </span>
          <span className="text-[13px] text-ink-2">{first ? 'Exercițiul 1 din 3' : 'Exercițiile 2 și 3'}</span>
        </div>
      </header>
      <main className="mx-auto max-w-[1240px] px-4 py-10 md:px-8 md:py-14">
        <h1 className="mb-8 max-w-[24ch] font-display text-[clamp(2rem,4vw,3.2rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
          {first ? 'Cum ai rezolva această sarcină?' : 'Ultimele două sarcini'}
        </h1>
        <Sandbox part={part} />
      </main>
    </div>
  )
}
