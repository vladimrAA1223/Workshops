import { useState } from 'react'
import Sandbox from './Sandbox'
import Stats from './Stats'
import { OrbMark } from '../components/ClaudeOrb'

/** Secțiunea de la finalul paginii principale, cu sandbox-ul și statistica pentru prezentator. */
export function SandboxSection() {
  const link = `${window.location.origin}/sandbox`
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="sandbox" className="scroll-mt-24 border-t border-line lg:scroll-mt-20">
      <div className="mx-auto max-w-[1240px] px-4 py-20 md:px-8 md:py-24">
        <header className="mb-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.75fr)] lg:items-end lg:gap-16">
          <div>
            <h2 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
              Sandbox: construiește procesul
            </h2>
            <p className="mt-4 max-w-[62ch] text-[16px] leading-[1.65] text-ink-2">
              Acum e rândul vostru. Trei exerciții: două pe datele voastre, unul pentru un client nou. Fiecare are 15 pași posibili. Alegeți 5, lipiți-i în ordine și rulați: procesul produce un rezultat chiar dacă e greșit, și arată exact unde și de ce.
            </p>
          </div>
          <div className="rounded-[20px] border border-line bg-surface p-5">
            <div className="text-[13.5px] font-semibold text-ink">Link pentru participanți</div>
            <p className="mt-1 text-[13px] leading-relaxed text-ink-2">
              Pe linkul separat nu se văd demo-urile, ca testul de dinainte de workshop să nu fie influențat.
            </p>
            <div className="mt-3 flex items-center gap-2">
              <code className="min-w-0 flex-1 truncate rounded-lg bg-paper px-3 py-2 font-sans text-[13px] text-ink">{link}</code>
              <button
                type="button"
                onClick={copy}
                className="shrink-0 rounded-full border border-line-strong px-3.5 py-2 text-[13px] font-medium text-ink hover:border-ink/40"
              >
                {copied ? 'Copiat' : 'Copiază'}
              </button>
            </div>
          </div>
        </header>
        <Sandbox />
        <div className="mt-8">
          <Stats />
        </div>
      </div>
    </section>
  )
}

/** Pagina separată /sandbox, pentru participanți: fără demo-uri, fără statistică. */
export function SandboxPage() {
  return (
    <div className="min-h-screen">
      <header className="border-b border-line">
        <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-4 px-4 md:px-8">
          <span className="flex items-center gap-2.5">
            <OrbMark size={22} />
            <span className="font-display text-[19px] font-semibold tracking-[-0.02em]">Atelier</span>
          </span>
          <span className="text-[13px] text-ink-2">Testul de proces</span>
        </div>
      </header>
      <main className="mx-auto max-w-[1240px] px-4 py-10 md:px-8 md:py-14">
        <h1 className="mb-8 max-w-[22ch] font-display text-[clamp(2rem,4vw,3.2rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
          Cum ai rezolva aceste trei sarcini?
        </h1>
        <Sandbox />
      </main>
    </div>
  )
}
