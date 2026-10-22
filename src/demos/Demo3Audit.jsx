import { useState } from 'react'
import { motion } from 'framer-motion'
import Transformation from '../components/Transformation'
import { CountUp } from '../components/ui'
import { CHANNEL_PROFILE, COMPETITOR_LINKS, COMPETITOR_OVERVIEW, COMPETITOR_POSTS } from '../data'
import { EASE } from '../lib'

const PLATFORM_DOT = {
  Facebook: '#3E63B8',
  Instagram: '#C2477F',
  TikTok: '#1B2233',
  YouTube: '#C93A2E',
}

// Poziții fixe, ca grămada să arate la fel la fiecare rulare: [stânga %, sus px, rotație °]
const PILE = [
  [0, 0, -3], [42, 14, 2.5], [17, 74, -1], [45, 112, 4], [2, 156, 1.5], [29, 204, -3.5], [46, 258, -1.5],
  [4, 282, 3], [23, 344, -2], [44, 384, 2], [0, 430, -1], [27, 482, 3], [45, 538, -2.5], [6, 560, 1.5],
]

// Tabelul se calculează din postări: frecvență, piloni, organic vs plătit.
const ROWS = CHANNEL_PROFILE.map((c) => {
  const posts = COMPETITOR_POSTS.filter((p) => p.platform === c.platform)
  const pillars = [...new Set(posts.map((p) => p.pillar))]
  const paid = posts.filter((p) => p.paid).length
  return { ...c, count: posts.length, pillars, paid, organic: posts.length - paid }
})
const TOTAL_PAID = ROWS.reduce((s, r) => s + r.paid, 0)

// Ce face Claude în fundal, pentru banda „În culise”
const TRACE = [
  { phase: 'gathering', app: 'facebook', text: 'Citește postările publice de pe Facebook și Instagram' },
  { phase: 'gathering', app: 'web', text: 'Citește postările de pe TikTok și YouTube' },
  { phase: 'thinking', app: 'think', text: 'Pe canale: 5 Facebook, 5 Instagram, 3 TikTok, 1 YouTube' },
  { phase: 'thinking', app: 'think', text: 'Promovate: 6 din 14, mai ales produsul și concursurile' },
  { phase: 'thinking', app: 'think', text: 'Tonul diferă pe canal: TikTok e ironic, YouTube cinematic' },
  { phase: 'building', app: 'sheets', text: 'Construiește tabelul de audit, rând cu rând' },
  { phase: 'building', app: 'docs', text: 'Scrie privirea de ansamblu și ce înseamnă pentru Caraiman' },
  { phase: 'done', app: 'check', text: 'Cifrele sunt numărate. Concluziile rămân la echipă' },
]

const LINKS_KEY = 'atelier-competitor-links'
const POST_LINKS_KEY = 'atelier-competitor-post-links'

const valid = (u) => /^https?:\/\/\S+\.\S+/.test((u ?? '').trim())

function load(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback
  } catch {
    return fallback
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // fără stocare: linkurile rămân până la reîncărcare
  }
}

// Linkurile paginilor și ale postărilor: din data.js, sau lipite pe loc și ținute în browser.
function useLinks() {
  const [pages, setPages] = useState(() => {
    const saved = load(LINKS_KEY, {})
    return Object.fromEntries(COMPETITOR_LINKS.map((l) => [l.platform, saved[l.platform] ?? l.url]))
  })
  const [posts, setPosts] = useState(() => {
    const saved = load(POST_LINKS_KEY, {})
    return COMPETITOR_POSTS.map((p, i) => saved[i] ?? p.url)
  })
  const setPage = (platform, url) => {
    const next = { ...pages, [platform]: url }
    setPages(next)
    save(LINKS_KEY, next)
  }
  const setPost = (i, url) => {
    const next = posts.map((u, j) => (j === i ? url : u))
    setPosts(next)
    save(POST_LINKS_KEY, Object.fromEntries(next.map((u, j) => [j, u])))
  }
  // Postarea are link propriu; altfel, cardul duce la pagina competitorului de pe același canal.
  const hrefFor = (i) => {
    if (valid(posts[i])) return { href: posts[i].trim(), label: 'postarea' }
    const page = pages[COMPETITOR_POSTS[i].platform]
    return valid(page) ? { href: page.trim(), label: 'pagina' } : null
  }
  return { pages, posts, setPage, setPost, hrefFor }
}

const input =
  'mt-0.5 w-full rounded-lg border border-line-strong bg-paper px-3 py-1.5 text-[13px] text-ink outline-none focus:border-accent'

function CompetitorLinks({ links }) {
  const { pages, posts, setPage, setPost } = links
  const [editing, setEditing] = useState(false)
  const anyPage = Object.values(pages).some(valid)
  const postCount = posts.filter(valid).length

  return (
    <div className="mb-4 rounded-2xl border border-line bg-surface px-4 py-3">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <span className="text-[13px] font-semibold text-ink">Paginile Ciucaș</span>
        {COMPETITOR_LINKS.map(({ platform }) =>
          valid(pages[platform]) ? (
            <a
              key={platform}
              href={pages[platform].trim()}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-full bg-paper px-2.5 py-1 text-[12.5px] font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink"
            >
              {platform} ↗
            </a>
          ) : (
            <span key={platform} className="rounded-full px-2.5 py-1 text-[12.5px] text-muted ring-1 ring-line">
              {platform}
            </span>
          ),
        )}
        <span className="text-[12.5px] text-muted">
          · {postCount} din {COMPETITOR_POSTS.length} postări cu link
        </span>
        <button
          type="button"
          onClick={() => setEditing((e) => !e)}
          className="ml-auto text-[12.5px] font-medium text-ink-2 underline decoration-line-strong underline-offset-4 hover:text-ink"
        >
          {editing ? 'Gata' : anyPage || postCount ? 'Schimbă linkurile' : 'Adaugă linkurile reale'}
        </button>
      </div>
      {editing && (
        <div className="mt-3 space-y-4">
          <div className="grid gap-2 sm:grid-cols-2">
            {COMPETITOR_LINKS.map(({ platform }) => (
              <label key={platform} className="block">
                <span className="text-[12px] text-muted">Pagina de {platform}</span>
                <input type="url" value={pages[platform]} onChange={(e) => setPage(platform, e.target.value)} placeholder="https://…" className={input} />
              </label>
            ))}
          </div>
          <div>
            <div className="text-[12.5px] font-semibold text-ink-2">Linkurile postărilor</div>
            <p className="text-[12px] text-muted">Fără link, cardul postării deschide pagina de pe același canal.</p>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              {COMPETITOR_POSTS.map((p, i) => (
                <label key={i} className="block min-w-0">
                  <span className="block truncate text-[12px] text-muted">
                    {p.date} · {p.platform} · {p.caption}
                  </span>
                  <input type="url" value={posts[i]} onChange={(e) => setPost(i, e.target.value)} placeholder="https://…" className={input} />
                </label>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default function Demo3Audit() {
  const links = useLinks()
  return (
    <>
      <CompetitorLinks links={links} />
      <Transformation
      inputTitle="Postările competitorului"
      inputMeta={`${COMPETITOR_POSTS.length} postări, nesortate`}
      outputTitle="Auditul structurat"
      outputMeta="numărat și clasificat"
      thinking={[
        'Citesc postările, una câte una',
        'Le grupez pe canale',
        'Număr postările pe lună',
        'Identific piloni, ton, promovare',
      ]}
      building="Completez tabelul"
      sourceCount={COMPETITOR_POSTS.length}
      sourceNoun="postări"
      gatherEvery={115}
      stepCount={ROWS.length + 2}
      stepDelays={[300, 750, 750, 750, 800, 1000]}
      wideOutput
      trace={TRACE}
      renderInput={(ctx) => <Pile ctx={ctx} hrefFor={links.hrefFor} />}
      renderOutput={(ctx) => <AuditTable ctx={ctx} />}
    />
    </>
  )
}

function Pile({ ctx, hrefFor }) {
  return (
    <div className="relative h-[640px]">
      {COMPETITOR_POSTS.map((p, i) => {
        const [left, top, rot] = PILE[i]
        const link = hrefFor(i)
        return (
          <motion.article
            key={i}
            ref={ctx.source(i)}
            animate={{ opacity: ctx.processed > i ? 0.22 : 1, scale: ctx.processed > i ? 0.97 : 1 }}
            transition={{ duration: 0.45 }}
            style={{ left: `${left}%`, top, rotate: rot, zIndex: i }}
            className="absolute w-[58%] rounded-xl border border-line bg-surface p-3 shadow-lift"
          >
            <div className="flex items-center justify-between gap-2 text-[11.5px]">
              {link ? (
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  title={`Deschide ${link.label} pe ${p.platform}`}
                  className="flex min-w-0 items-center gap-1.5 font-medium text-ink underline decoration-line-strong underline-offset-2 hover:decoration-ink"
                >
                  <span className="size-2 shrink-0 rounded-full" style={{ background: PLATFORM_DOT[p.platform] }} />
                  <span className="truncate">{p.platform}</span>
                  <span className="shrink-0" aria-hidden="true">↗</span>
                </a>
              ) : (
                <span className="flex min-w-0 items-center gap-1.5 font-medium text-ink">
                  <span className="size-2 shrink-0 rounded-full" style={{ background: PLATFORM_DOT[p.platform] }} />
                  <span className="truncate">{p.platform}</span>
                </span>
              )}
              <span className="shrink-0 tabular-nums text-muted">
                {p.date}, {p.type}
              </span>
            </div>
            <p className="mt-1.5 line-clamp-2 text-[12.5px] leading-snug text-ink-2">{p.caption}</p>
            {p.paid && <div className="mt-1.5 text-[11px] font-medium text-muted">Sponsorizat</div>}
          </motion.article>
        )
      })}
    </div>
  )
}

function AuditTable({ ctx }) {
  const rows = ROWS.slice(0, Math.min(ctx.revealed, ROWS.length))
  return (
    <div className="space-y-4">
      <div className="-mx-1 overflow-x-auto px-1">
        <table className="w-full min-w-[520px] border-collapse text-left text-[13px]">
          <thead>
            <tr className="border-b border-line-strong/70 text-[12px] text-muted">
              <th className="py-2 pr-3 font-medium">Canal și rol</th>
              <th className="py-2 pr-3 text-right font-medium">Postări/lună</th>
              <th className="py-2 pr-3 font-medium">Piloni de conținut</th>
              <th className="py-2 pr-3 font-medium">Ton</th>
              <th className="py-2 font-medium">Organic / plătit</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <motion.tr
                key={r.platform}
                initial={{ opacity: 0, x: -14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="border-b border-line/80 align-top"
              >
                <td className="py-3 pr-3">
                  <div className="flex items-center gap-1.5 font-semibold text-ink">
                    <span className="size-2 rounded-full" style={{ background: PLATFORM_DOT[r.platform] }} />
                    {r.platform}
                  </div>
                  <div className="mt-0.5 text-[12px] leading-snug text-muted">{r.role}</div>
                </td>
                <td className="py-3 pr-3 text-right font-display text-[22px] font-semibold leading-none tracking-[-0.02em] text-ink">
                  <CountUp value={r.count} duration={0.7} />
                </td>
                <td className="py-3 pr-3">
                  <div className="flex flex-wrap gap-1">
                    {r.pillars.map((p) => (
                      <span key={p} className="rounded-md bg-paper px-1.5 py-0.5 text-[11.5px] text-ink-2">
                        {p}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="py-3 pr-3 text-[12.5px] text-ink-2">{r.tone}</td>
                <td className="py-3">
                  <div className="text-[12.5px] tabular-nums text-ink">
                    {r.organic} / {r.paid}
                  </div>
                  <div className="mt-1.5 flex h-1.5 w-16 overflow-hidden rounded-full bg-line">
                    <motion.div
                      className="h-full bg-keep"
                      initial={{ width: 0 }}
                      animate={{ width: `${(r.organic / r.count) * 100}%` }}
                      transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
                    />
                    <motion.div
                      className="h-full bg-accent"
                      initial={{ width: 0 }}
                      animate={{ width: `${(r.paid / r.count) * 100}%` }}
                      transition={{ duration: 0.7, delay: 0.35, ease: EASE }}
                    />
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center gap-4 text-[12px] text-muted">
        <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-keep" />Organic</span>
        <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-accent" />Plătit</span>
      </div>

      {ctx.revealed > ROWS.length && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="grid grid-cols-3 gap-3 rounded-2xl bg-paper p-4"
        >
          {[
            [COMPETITOR_POSTS.length, 'postări numărate'],
            [ROWS.length, 'canale active'],
            [TOTAL_PAID, 'postări promovate'],
          ].map(([v, l]) => (
            <div key={l}>
              <div className="font-display text-[26px] font-semibold leading-none tracking-[-0.02em] text-ink">
                <CountUp value={v} duration={0.8} />
              </div>
              <div className="mt-1 text-[12px] text-muted">{l}</div>
            </div>
          ))}
          <p className="col-span-3 border-t border-line pt-3 text-[12.5px] leading-snug text-ink-2">
            Zero numărat de mână. Echipa validează rolul și tonul, apoi trece la concluzii.
          </p>
        </motion.div>
      )}

      {ctx.revealed > ROWS.length + 1 && <Overview />}
    </div>
  )
}

function Overview() {
  const o = COMPETITOR_OVERVIEW
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: EASE }}
      className="rounded-2xl border border-line bg-surface p-5"
    >
      <h4 className="text-[14px] font-semibold text-ink">Competitor overview: Ciucaș</h4>
      <p className="mt-1 text-[13.5px] leading-snug text-ink-2">{o.positioning}</p>
      <dl className="mt-3 grid grid-cols-3 gap-2">
        {o.facts.map(([v, k]) => (
          <div key={k} className="rounded-xl bg-paper px-3 py-2">
            <dd className="font-display text-[20px] font-semibold tracking-[-0.02em] text-ink">{v}</dd>
            <dt className="text-[11.5px] leading-snug text-muted">{k}</dt>
          </div>
        ))}
      </dl>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <div className="text-[12.5px] font-semibold text-ink-2">Ce face bine</div>
          <ul className="mt-1.5 space-y-1 text-[13px] leading-snug text-ink-2">
            {o.strengths.map((s) => (
              <li key={s}>· {s}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl bg-keep-soft/60 p-3">
          <div className="text-[12.5px] font-semibold text-keep">Ce înseamnă pentru Caraiman</div>
          <ul className="mt-1.5 space-y-1 text-[13px] leading-snug text-ink-2">
            {o.forCaraiman.map((s) => (
              <li key={s}>· {s}</li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  )
}
