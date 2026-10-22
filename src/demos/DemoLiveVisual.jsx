import { useContext, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import ClaudeOrb from '../components/ClaudeOrb'
import Backstage from '../components/Backstage'
import { DemoContext, SavedTimer } from '../components/Transformation'
import { Tag } from '../components/ui'
import { EASE, fmt } from '../lib'
import { markDone } from '../progress'

// Verificare reală: imaginea pleacă la /api/check-image, care o trimite lui Claude cu brief-ul și brandbook-ul Caraiman.

const MAX_SIDE = 1568

const VERDICT = {
  conform: { tone: 'keep', label: 'Conform', cls: 'border-keep/30 bg-keep-soft' },
  de_corectat: { tone: 'check', label: 'De corectat', cls: 'border-check/30 bg-check-soft/70' },
  neconform: { tone: 'drop', label: 'Neconform', cls: 'border-drop/30 bg-drop-soft/70' },
}
const STATUS = {
  ok: { tone: 'keep', label: 'Respectat' },
  fix: { tone: 'check', label: 'De corectat' },
  fail: { tone: 'drop', label: 'Încălcat' },
  na: { tone: 'neutral', label: 'Nu se aplică' },
}

// Imaginea, redusă în browser la maximum 1568 px pe latura lungă și trimisă ca JPEG.
async function prepare(source) {
  const img = await new Promise((resolve, reject) => {
    const el = new Image()
    el.onload = () => resolve(el)
    el.onerror = () => reject(new Error('Fișierul nu e o imagine pe care browserul o poate citi.'))
    el.src = source
  })
  const scale = Math.min(1, MAX_SIDE / Math.max(img.naturalWidth, img.naturalHeight))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(img.naturalWidth * scale)
  canvas.height = Math.round(img.naturalHeight * scale)
  const g = canvas.getContext('2d')
  g.fillStyle = '#fff'
  g.fillRect(0, 0, canvas.width, canvas.height)
  g.drawImage(img, 0, 0, canvas.width, canvas.height)
  const url = canvas.toDataURL('image/jpeg', 0.86)
  return { url, data: url.split(',')[1], width: canvas.width, height: canvas.height }
}

// Un vizual de test, desenat pe loc, cu greșeli intenționate: fundal magenta, text în engleză, fără mesajul de consum responsabil.
function testVisual() {
  const c = document.createElement('canvas')
  c.width = 1080
  c.height = 1080
  const g = c.getContext('2d')
  const bg = g.createLinearGradient(0, 0, 1080, 1080)
  bg.addColorStop(0, '#E0218A')
  bg.addColorStop(1, '#7B2FF7')
  g.fillStyle = bg
  g.fillRect(0, 0, 1080, 1080)
  g.fillStyle = '#2E4A2C'
  g.beginPath()
  g.moveTo(0, 820)
  g.lineTo(300, 520)
  g.lineTo(520, 760)
  g.lineTo(760, 460)
  g.lineTo(1080, 820)
  g.lineTo(1080, 1080)
  g.lineTo(0, 1080)
  g.fill()
  g.fillStyle = '#fff'
  g.textAlign = 'center'
  g.font = 'bold 92px Arial, sans-serif'
  g.fillText('CATCH YOUR BREATH', 540, 230)
  g.font = '44px Arial, sans-serif'
  g.fillText('#CatchYourBreath  #Trail', 540, 310)
  g.font = 'bold 64px Georgia, serif'
  g.fillText('CARAIMAN', 540, 960)
  g.font = '30px Arial, sans-serif'
  g.fillText('Gust echilibrat, numai bun să-ți tragi sufletul', 540, 1010)
  return c.toDataURL('image/png')
}

export default function DemoLiveVisual() {
  const reduce = useReducedMotion()
  const demo = useContext(DemoContext)
  const [image, setImage] = useState(null) // { url, data, width, height, name }
  const [phase, setPhase] = useState('idle') // idle | ready | thinking | done | error
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)
  const [trace, setTrace] = useState([])
  const [elapsed, setElapsed] = useState(0)
  const [drag, setDrag] = useState(false)
  const started = useRef(0)
  const input = useRef(null)

  useEffect(() => {
    if (phase !== 'thinking') return
    const id = setInterval(() => setElapsed((performance.now() - started.current) / 1000), 200)
    return () => clearInterval(id)
  }, [phase])

  const log = (app, text) => setTrace((t) => [...t, { app, text, t: (performance.now() - started.current) / 1000 }])

  const load = async (source, name) => {
    setError(null)
    setResult(null)
    setTrace([])
    try {
      const img = await prepare(source)
      setImage({ ...img, name })
      setPhase('ready')
    } catch (e) {
      setError(e.message)
      setPhase('error')
    }
  }

  const pick = (file) => {
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setError('Alegeți o imagine: JPEG, PNG sau WebP.')
      setPhase('error')
      return
    }
    const reader = new FileReader()
    reader.onload = () => load(reader.result, file.name)
    reader.readAsDataURL(file)
  }

  const check = async () => {
    if (!image) return
    started.current = performance.now()
    setElapsed(0)
    setResult(null)
    setError(null)
    setTrace([])
    setPhase('thinking')
    log('file', `Primește vizualul: ${image.name}, ${image.width}×${image.height} px`)
    log('project', 'Îl trimite lui Claude, cu brief-ul și brandbook-ul Caraiman')
    log('think', 'Verifică culorile, logo-ul, tagline-ul, fonturile, limba și consumul responsabil')
    try {
      const res = await fetch('/api/check-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image: image.data, mediaType: 'image/jpeg' }),
      })
      const body = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(body.error || `Serverul a răspuns cu ${res.status}.`)
      const secs = (performance.now() - started.current) / 1000
      setElapsed(secs)
      setResult(body.result)
      const counts = body.result.checks.reduce((m, c) => ({ ...m, [c.status]: (m[c.status] ?? 0) + 1 }), {})
      log('check', `Verdict: ${VERDICT[body.result.verdict]?.label ?? body.result.verdict}. ${counts.ok ?? 0} reguli respectate, ${(counts.fix ?? 0) + (counts.fail ?? 0)} de rezolvat`)
      setPhase('done')
      markDone(demo?.id, secs)
    } catch (e) {
      log('check', 'Verificarea nu a putut fi făcută')
      setError(e.message === 'Failed to fetch' ? 'Nu am putut contacta serverul. Verificați conexiunea.' : e.message)
      setPhase('error')
    }
  }

  const running = phase === 'thinking'
  const progress = phase === 'done' ? 1 : running ? Math.min(0.9, elapsed / 12) : 0
  const backstagePhase = running ? 'thinking' : phase === 'done' ? 'done' : 'idle'

  return (
    <div className="overflow-clip rounded-[26px] border border-line bg-surface shadow-panel">
      <div className="relative flex items-center justify-between gap-3 px-4 py-3 sm:px-5">
        <div className="flex min-w-0 items-center gap-2.5 text-[13px] text-ink-2">
          <span className={`size-2 shrink-0 rounded-full ${phase === 'done' ? 'bg-keep' : running ? 'bg-accent' : phase === 'error' ? 'bg-drop' : 'bg-line-strong'}`} />
          <span className="truncate tabular-nums">
            {
              {
                idle: 'Live: încărcați o poză a vizualului',
                ready: 'Vizual pregătit. Apăsați Verifică.',
                thinking: `Claude verifică… ${fmt(elapsed, 1)} s`,
                done: `Verificat live în ${fmt(elapsed, 1)} s`,
                error: 'Verificarea nu a mers',
              }[phase]
            }
          </span>
        </div>
        <button
          type="button"
          onClick={check}
          disabled={!image || running}
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-ink py-2 pl-3.5 pr-4 text-[13.5px] font-medium text-white shadow-lift transition-[transform,background-color,opacity] hover:bg-[#262f45] active:scale-[0.97] disabled:opacity-45"
        >
          <svg viewBox="0 0 16 16" className="size-3.5" fill="currentColor" aria-hidden="true">
            <path d="M4.5 2.9v10.2c0 .6.66.97 1.17.65l8.1-5.1a.77.77 0 0 0 0-1.3l-8.1-5.1A.77.77 0 0 0 4.5 2.9Z" />
          </svg>
          {phase === 'done' ? 'Verifică din nou' : 'Verifică'}
        </button>
        <div className="absolute inset-x-0 bottom-0 h-px bg-line">
          <motion.div
            className={`h-full ${phase === 'done' ? 'bg-keep' : 'bg-accent'}`}
            animate={{ width: `${progress * 100}%`, opacity: progress ? 1 : 0 }}
            transition={{ duration: 0.4, ease: EASE }}
          />
        </div>
      </div>

      <Backstage
        trace={trace.length ? trace : [{ app: 'file', text: '', t: 0 }, { app: 'project', text: '', t: 0 }]}
        shown={trace.length}
        phase={backstagePhase}
      />

      <div className="relative grid lg:grid-cols-[minmax(0,0.9fr)_184px_minmax(0,1.1fr)]">
        <section className="min-w-0 bg-raw p-4 sm:p-6">
          <header className="mb-4 flex items-baseline justify-between gap-3">
            <h3 className="text-[15px] font-semibold tracking-[-0.01em] text-ink">Vizualul</h3>
            <span className="text-right text-[12.5px] text-muted">poză de pe telefon sau fișier</span>
          </header>
          <label
            onDragOver={(e) => {
              e.preventDefault()
              setDrag(true)
            }}
            onDragLeave={() => setDrag(false)}
            onDrop={(e) => {
              e.preventDefault()
              setDrag(false)
              pick(e.dataTransfer.files?.[0])
            }}
            className={`group relative flex min-h-[300px] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed transition-colors ${
              drag ? 'border-accent bg-accent-soft/60' : 'border-line-strong bg-surface hover:border-ink/30'
            }`}
          >
            <input
              ref={input}
              type="file"
              accept="image/*"
              capture="environment"
              className="sr-only"
              onChange={(e) => {
                pick(e.target.files?.[0])
                e.target.value = ''
              }}
            />
            {image ? (
              <img src={image.url} alt="Vizualul de verificat" className="max-h-[420px] w-full object-contain" />
            ) : (
              <div className="px-6 text-center">
                <div className="mx-auto grid size-12 place-items-center rounded-full bg-paper text-ink-2">
                  <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
                    <circle cx="12" cy="13" r="3.5" />
                  </svg>
                </div>
                <p className="mt-3 text-[14.5px] font-medium text-ink">Faceți o poză sau trageți imaginea aici</p>
                <p className="mt-1 text-[13px] text-muted">Pe telefon se deschide camera. Merge și o poză a unui ecran sau a unui print.</p>
              </div>
            )}
          </label>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[12.5px]">
            <span className="truncate text-muted">{image ? image.name : 'Nicio imagine încă'}</span>
            <button
              type="button"
              onClick={() => load(testVisual(), 'vizual-test.png')}
              className="font-medium text-ink-2 underline decoration-line-strong underline-offset-4 hover:text-ink"
            >
              Folosește un vizual de test
            </button>
          </div>
        </section>

        <div className={`relative border-y border-line transition-colors duration-700 lg:border-x lg:border-y-0 ${running ? 'bg-accent-soft/60' : 'bg-surface'}`}>
          <div className="flex items-center gap-4 px-5 py-5 lg:sticky lg:top-[38vh] lg:flex-col lg:gap-5 lg:px-4 lg:py-12">
            <ClaudeOrb phase={running ? 'thinking' : phase === 'done' ? 'done' : 'idle'} size={reduce ? 72 : 80} />
            <div className="min-w-0 lg:text-center">
              <div className="text-[13px] font-semibold text-ink">Claude</div>
              <p className="mt-0.5 text-[12.5px] leading-snug text-muted lg:w-[152px]">
                {running ? 'Compar vizualul cu brandbook-ul' : phase === 'done' ? 'Gata' : 'Aștept vizualul'}
              </p>
            </div>
            {demo?.manual && <SavedTimer minutes={demo.manual} progress={progress} phase={phase === 'done' ? 'done' : running ? 'building' : 'idle'} />}
          </div>
        </div>

        <section className="min-w-0 p-4 sm:p-6">
          <header className="mb-4 flex items-baseline justify-between gap-3">
            <h3 className="text-[15px] font-semibold tracking-[-0.01em] text-ink">Verificarea lui Claude</h3>
            <span className="text-right text-[12.5px] text-muted">brief și brandbook Caraiman</span>
          </header>
          <AnimatePresence mode="wait">
            {result ? (
              <Result key="r" result={result} />
            ) : error ? (
              <motion.div key="e" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-2xl border border-drop/30 bg-drop-soft/60 p-5 text-[14px] leading-snug text-ink">
                {error}
              </motion.div>
            ) : (
              <motion.div key="p" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex min-h-[300px] flex-col justify-between rounded-2xl border border-dashed border-line-strong/80 p-5">
                <div className="space-y-3">
                  {[78, 92, 64, 86, 52].map((w, i) => (
                    <div key={i} className={`h-2.5 rounded-full ${running ? 'skeleton' : 'bg-line/70'}`} style={{ width: `${w}%` }} />
                  ))}
                </div>
                <p className="text-[13px] text-muted">
                  {running ? 'Claude se uită la vizual, regulă cu regulă…' : 'Verdictul apare aici, cu pagina din brandbook pentru fiecare regulă.'}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </div>
    </div>
  )
}

function Result({ result }) {
  const v = VERDICT[result.verdict] ?? VERDICT.de_corectat
  const order = { fail: 0, fix: 1, ok: 2, na: 3 }
  const checks = [...result.checks].sort((a, b) => order[a.status] - order[b.status])
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE }} className="space-y-4">
      <div className={`rounded-2xl border p-5 ${v.cls}`}>
        <Tag tone={v.tone}>{v.label}</Tag>
        <p className="mt-2.5 font-display text-[19px] font-semibold leading-snug tracking-[-0.015em] text-ink">{result.summary}</p>
        <p className="mt-1.5 text-[13px] text-ink-2">{result.seen}</p>
      </div>
      <ul className="overflow-hidden rounded-2xl border border-line bg-surface">
        {checks.map((c, i) => {
          const s = STATUS[c.status] ?? STATUS.na
          return (
            <motion.li
              key={`${c.rule}-${i}`}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + i * 0.08, duration: 0.4, ease: EASE }}
              className="grid grid-cols-[112px_minmax(0,1fr)] gap-3 border-b border-line/80 px-4 py-2.5 last:border-b-0"
            >
              <span className="pt-px">
                <Tag tone={s.tone}>{s.label}</Tag>
              </span>
              <span className="min-w-0 text-[13px] leading-snug">
                <span className="font-medium text-ink">{c.rule}.</span> <span className="text-ink-2">{c.note}</span>
                <span className="mt-0.5 block text-[11.5px] text-muted">{c.ref}</span>
              </span>
            </motion.li>
          )
        })}
      </ul>
      {result.clientQuestion && (
        <div className="rounded-2xl bg-ink p-4 text-[13.5px] leading-snug text-white/85">
          <span className="font-semibold text-white">Întrebare pentru client:</span> {result.clientQuestion}
        </div>
      )}
    </motion.div>
  )
}
