import { CATALOG, CATALOG_KINDS, DEMO_NEEDS, PACKS, SETUP_ORDER } from '../data'
import { AppTag } from '../components/apps'
import { OrbMark } from '../components/ClaudeOrb'
import { KIND_TONE } from '../components/Sections'

const ITEM = Object.fromEntries(CATALOG.map((c) => [c.id, c]))

// Unde e folosit fiecare conector: numerele demo-urilor, în ordinea din site.
const USED_IN = Object.fromEntries(
  CATALOG.map((c) => [
    c.id,
    PACKS.flatMap((p) => p.items).filter((d) => DEMO_NEEDS[d.id]?.some((n) => n.id === c.id)),
  ]),
)

// Cât de gata e un demo: doar conectori oficiali și ce e inclus, sau mai cere un export ori o integrare.
function readiness(demoId) {
  const kinds = (DEMO_NEEDS[demoId] ?? []).filter((n) => n.required).map((n) => ITEM[n.id].kind)
  if (kinds.includes('integrare')) return { tone: 'bg-check-soft text-check', label: 'Cere o integrare' }
  if (kinds.includes('export')) return { tone: 'bg-paper text-ink-2 ring-1 ring-line', label: 'Cere un export' }
  return { tone: 'bg-keep-soft text-keep', label: 'Gata cu conectorii oficiali' }
}

export default function ConnectorsPage() {
  const counts = Object.fromEntries(Object.keys(CATALOG_KINDS).map((k) => [k, CATALOG.filter((c) => c.kind === k).length]))

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-4 px-4 md:px-8">
          <a href="/" className="flex items-center gap-2.5" aria-label="Atelier, înapoi la demo-uri">
            <OrbMark size={22} />
            <span className="font-display text-[19px] font-semibold tracking-[-0.02em]">Atelier</span>
          </a>
          <a href="/#conectori" className="text-[13.5px] font-medium text-ink-2 hover:text-ink">
            ← Înapoi la demo-uri
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-[1240px] px-4 py-14 md:px-8 md:py-20">
        <p className="text-[13px] font-medium text-muted">Implementare</p>
        <h1 className="mt-3 max-w-[18ch] font-display text-[clamp(2.4rem,5vw,4rem)] font-semibold leading-[0.98] tracking-[-0.04em]">
          Conectorii pentru toate demo-urile
        </h1>
        <p className="mt-5 max-w-[62ch] text-[17px] leading-[1.65] text-ink-2">
          Ce trebuie legat de Claude ca fiecare demo de azi să ruleze pe datele voastre reale. Cele mai multe merg doar cu conectorii oficiali. Două surse au nevoie de un export, iar una de o integrare construită o dată.
        </p>

        <dl className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {Object.entries(CATALOG_KINDS).map(([k, v]) => (
            <div key={k} className="rounded-2xl border border-line bg-surface p-4">
              <dt className="flex items-center justify-between gap-2">
                <span className={`rounded-full px-2.5 py-1 text-[12px] font-semibold ${KIND_TONE[k]}`}>{v.label}</span>
                <span className="font-display text-[26px] font-semibold leading-none tracking-[-0.02em] text-ink">{counts[k]}</span>
              </dt>
              <dd className="mt-2 text-[13.5px] leading-snug text-ink-2">{v.note}</dd>
            </div>
          ))}
        </dl>

        <section className="mt-16">
          <h2 className="font-display text-[clamp(1.6rem,2.6vw,2.2rem)] font-semibold tracking-[-0.03em]">Demo cu demo</h2>
          <div className="mt-6 space-y-8">
            {PACKS.map((p) => (
              <div key={p.id}>
                <div className="mb-2 flex items-center gap-2.5">
                  <span className="grid size-6 place-items-center rounded-full bg-ink text-[12px] font-semibold text-white">{p.n}</span>
                  <span className="text-[14px] font-semibold text-ink">{p.role}</span>
                </div>
                <ul className="overflow-hidden rounded-2xl border border-line bg-surface">
                  {p.items.map((d) => {
                    const r = readiness(d.id)
                    return (
                      <li key={d.id} className="grid gap-3 border-b border-line/80 px-4 py-3.5 last:border-b-0 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.6fr)_auto] md:items-center">
                        <a href={`/#${d.id}`} className="flex items-baseline gap-3 hover:underline hover:underline-offset-4">
                          <span className="font-display text-[14px] font-medium tabular-nums text-muted">{d.n}</span>
                          <span className="text-[14.5px] font-medium text-ink">{d.title}</span>
                        </a>
                        <ul className="flex flex-wrap gap-x-3 gap-y-1.5">
                          {DEMO_NEEDS[d.id].map((n) => (
                            <li key={n.id} className="flex items-center gap-1.5 text-[12.5px]">
                              <AppTag app={ITEM[n.id].app} />
                              <span className={n.required ? 'text-ink-2' : 'text-muted'}>
                                {n.required ? '' : 'opțional'}
                                {n.note ? `${n.required ? '' : ', '}${n.note}` : ''}
                              </span>
                            </li>
                          ))}
                        </ul>
                        <span className={`justify-self-start rounded-full px-2.5 py-1 text-[12px] font-semibold md:justify-self-end ${r.tone}`}>{r.label}</span>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="font-display text-[clamp(1.6rem,2.6vw,2.2rem)] font-semibold tracking-[-0.03em]">Toate piesele</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {CATALOG.map((c) => (
              <li key={c.id} className="flex flex-col rounded-[20px] border border-line bg-surface p-5">
                <div className="flex items-center justify-between gap-2">
                  <AppTag app={c.app} />
                  <span className={`rounded-full px-2 py-0.5 text-[11.5px] font-semibold ${KIND_TONE[c.kind]}`}>{CATALOG_KINDS[c.kind].label}</span>
                </div>
                <h3 className="mt-3 text-[16px] font-semibold text-ink">{c.name}</h3>
                <p className="mt-1 text-[13.5px] leading-snug text-ink-2">{c.does}</p>
                <div className="mt-3 flex-1 rounded-xl bg-paper px-3 py-2.5 text-[13px] leading-snug text-ink-2">
                  <span className="font-medium text-ink">Configurare:</span> {c.setup}
                </div>
                <div className="mt-3 text-[12px] text-muted">
                  {USED_IN[c.id].length ? (
                    <>
                      În demo-urile{' '}
                      {USED_IN[c.id].map((d, j) => (
                        <span key={d.id}>
                          {j > 0 && ', '}
                          <a href={`/#${d.id}`} className="font-medium text-ink-2 underline decoration-line-strong underline-offset-2 hover:text-ink">
                            {d.n}
                          </a>
                        </span>
                      ))}
                    </>
                  ) : (
                    'Opțional'
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16 grid gap-10 rounded-[26px] bg-ink p-6 text-white md:p-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <h2 className="font-display text-[clamp(1.6rem,2.6vw,2.2rem)] font-semibold tracking-[-0.03em]">În ce ordine se configurează</h2>
            <p className="mt-3 text-[14.5px] leading-relaxed text-white/70">
              Primele patru se fac într-o zi. Rutina de exporturi pornește cu primul raport. Integrarea Meta e singura piesă construită.
            </p>
          </div>
          <ol className="space-y-3">
            {SETUP_ORDER.map(([k, v], i) => (
              <li key={k} className="grid grid-cols-[32px_minmax(0,1fr)] gap-3">
                <span className="grid size-8 place-items-center rounded-full bg-white text-[13px] font-semibold text-ink">{i + 1}</span>
                <div className="pt-1">
                  <div className="text-[15px] font-semibold">{k}</div>
                  <p className="mt-0.5 text-[14px] leading-relaxed text-white/70">{v}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <p className="mt-8 text-[12.5px] text-muted">
          Verificat în directorul de conectori Claude și pe support.claude.com, în octombrie 2026. Disponibilitatea poate depinde de planul Claude al agenției.
        </p>
      </main>
    </div>
  )
}
