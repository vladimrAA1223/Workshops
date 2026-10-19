import { EXTRA_DEMOS } from '../data-noi'

// Separator pentru demo-urile A, B, C, adăugate după cele șase.
export default function ExtraIntro() {
  return (
    <section id="incaTrei" className="scroll-mt-24 border-t border-line">
      <div className="mx-auto grid max-w-[1240px] gap-8 px-4 py-16 md:px-8 md:py-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <p className="text-[13px] font-medium text-muted">Încă trei, pentru client service și design</p>
          <h2 className="mt-3 max-w-[16ch] font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
            Mai puține runde cu clientul
          </h2>
        </div>
        <div>
          <p className="max-w-[62ch] text-[16.5px] leading-[1.7] text-ink-2">
            Pe Caraiman, cu brief-ul, strategia și brandbook-ul. Același principiu în toate trei: tot ce are deja răspuns în documente se
            rezolvă în agenție, iar clientul primește doar deciziile care chiar sunt ale lui, într-un singur mesaj.
          </p>
          <ol className="mt-8 grid gap-6 sm:grid-cols-3">
            {EXTRA_DEMOS.map((d) => (
              <li key={d.id}>
                <a href={`#${d.id}`} className="group block">
                  <span className="grid size-7 place-items-center rounded-full bg-accent-soft font-display text-[13px] font-semibold text-accent">
                    {d.n}
                  </span>
                  <div className="mt-3 text-[15px] font-semibold text-ink group-hover:underline group-hover:underline-offset-4">
                    {d.title}
                  </div>
                  <p className="mt-1 text-[14px] leading-relaxed text-ink-2">{d.short}</p>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
