import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Transformation from '../components/Transformation'
import { INFOGRAPHIC } from '../data'
import { EASE, fmt } from '../lib'

const share = INFOGRAPHIC.highlight.part / INFOGRAPHIC.highlight.total

// Ce face Claude în fundal, pentru banda „În culise”
const TRACE = [
  { phase: 'gathering', app: 'file', text: 'Primește imaginea: infografic_adama_v3.png' },
  { phase: 'thinking', app: 'think', text: '„vizualzări”: lipsește un „i”' },
  { phase: 'thinking', app: 'think', text: 'Cifrele se potrivesc cu raportul recalculat din demo 2' },
  { phase: 'building', app: 'code', text: 'Reconstruiește imaginea ca componentă: texte, cifre, grafic' },
  { phase: 'done', app: 'check', text: 'Fiecare text se poate corecta direct' },
]

export default function Demo5Infographic() {
  return (
    <Transformation
      inputTitle="Imaginea generată"
      inputMeta="infografic_adama_v3.png"
      outputTitle="Infograficul ca componentă"
      outputMeta="fiecare text se editează"
      thinking={[
        'Citesc imaginea, bloc cu bloc',
        'Extrag textele și cifrele',
        'Verific cifrele față de raport',
        'Refac layoutul ca structură',
      ]}
      building="Construiesc componenta"
      sourceCount={6}
      sourceNoun="blocuri în imagine"
      gatherEvery={190}
      stepCount={7}
      stepDelays={[300, 420, 420, 420, 420, 520, 600]}
      trace={TRACE}
      renderInput={(ctx) => <FlatImage ctx={ctx} />}
      renderOutput={(ctx) => <LiveInfographic ctx={ctx} />}
    />
  )
}

/* Același layout, folosit de ambele variante. `slot(i)` învelește fiecare bloc. */
function Layout({ data, slot, text }) {
  return (
    <div className="relative flex aspect-[4/5] flex-col overflow-hidden rounded-xl bg-field p-[7%] text-white">
      <div
        className="pointer-events-none absolute -right-[20%] -top-[18%] size-[70%] rounded-full opacity-60"
        style={{ background: 'radial-gradient(closest-side, rgba(233,213,138,.28), transparent)' }}
      />
      {slot(0,
        <div className="relative">
          <div className="text-[clamp(10px,2.4cqi,13px)] text-wheat/90">{text('period', data.period)}</div>
          <div className="mt-1 font-display text-[clamp(18px,6.4cqi,30px)] font-semibold leading-[1.05] tracking-[-0.02em]">
            {text('title', data.title)}
          </div>
        </div>,
      )}
      <div className="relative mt-[7%] grid flex-1 grid-cols-2 gap-[4%]">
        {data.stats.map((s, i) =>
          slot(i + 1,
            <div className="flex h-full flex-col justify-end rounded-lg bg-field-2 p-[9%]">
              <div className="font-display text-[clamp(20px,7.6cqi,38px)] font-semibold leading-none tracking-[-0.03em] tabular-nums">
                {text(`v${i}`, s.value)}
              </div>
              <div className="mt-1.5 text-[clamp(10px,2.6cqi,13px)] text-white/75">{text(`l${i}`, s.label, s)}</div>
            </div>,
            i,
          ),
        )}
      </div>
      {slot(5,
        <div className="relative mt-[6%]">
          <div className="flex items-baseline justify-between gap-3 text-[clamp(10px,2.6cqi,13px)]">
            <span className="text-white/85">{text('hl', data.highlight.label)}</span>
            <span className="tabular-nums text-wheat">{fmt(data.highlight.part)}</span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/12">
            <div className="h-full rounded-full bg-wheat" style={{ width: `${share * 100}%` }} />
          </div>
          <div className="mt-[5%] text-[clamp(9px,2.2cqi,11px)] text-white/50">{text('src', data.source)}</div>
        </div>,
      )}
    </div>
  )
}

function FlatImage({ ctx }) {
  const plain = (_k, v) => v
  return (
    <div>
      <div className="mx-auto max-w-[400px]">
        <div className="raster relative select-none rounded-xl shadow-lift [container-type:inline-size]" style={{ filter: 'blur(.25px) saturate(.92)' }}>
          <Layout
            data={INFOGRAPHIC}
            text={(k, v, s) =>
              s?.typo ? (
                <span className="relative">
                  {v}
                  <span className="absolute -inset-x-1.5 -inset-y-1 rounded-[50%] border-2 border-[#FF6B5B]" />
                </span>
              ) : (
                plain(k, v)
              )
            }
            slot={(i, node) => (
              <motion.div
                key={i}
                ref={ctx.source(i)}
                className={i >= 1 && i <= 4 ? 'h-full' : ''}
                animate={{ opacity: ctx.processed > i && !ctx.done ? 0.45 : 1 }}
              >
                {node}
              </motion.div>
            )}
          />
        </div>
      </div>
      <div className="mx-auto mt-4 flex max-w-[400px] items-start justify-between gap-4">
        <p className="text-[13px] leading-snug text-ink-2">
          O singură literă lipsă, în „vizualzări”. Într-o imagine, singura reparație e să o generezi din nou, de la zero.
        </p>
        <button
          type="button"
          disabled
          className="shrink-0 rounded-full border border-line-strong px-3 py-1.5 text-[12.5px] font-medium text-muted"
          title="Într-o imagine nu poți corecta doar un cuvânt"
        >
          Regenerează tot
        </button>
      </div>
    </div>
  )
}

function LiveInfographic({ ctx }) {
  const [data, setData] = useState(INFOGRAPHIC)
  const [saved, setSaved] = useState(null)

  const set = (key, value) => {
    setData((d) => {
      if (key === 'title' || key === 'period' || key === 'source') return { ...d, [key]: value }
      if (key === 'hl') return { ...d, highlight: { ...d.highlight, label: value } }
      const i = Number(key.slice(1))
      const stats = d.stats.map((s, j) => (j === i ? { ...s, [key[0] === 'v' ? 'value' : 'label']: value } : s))
      return { ...d, stats }
    })
    setSaved(key)
  }

  const typoStat = data.stats.find((s) => s.typo)
  const typoOpen = typoStat && typoStat.label === INFOGRAPHIC.stats.find((s) => s.typo).label

  return (
    <div>
      <div className="mx-auto max-w-[400px] [container-type:inline-size]">
        <Layout
          data={data}
          text={(k, v, s) => (
            <Editable value={v} onChange={(nv) => set(k, nv)} flagged={s?.typo && typoOpen} />
          )}
          slot={(i, node) => (
            <AnimatePresence key={i}>
              {ctx.revealed > i ? (
                <motion.div
                  className={i >= 1 && i <= 4 ? 'h-full' : ''}
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.5, ease: EASE }}
                >
                  {node}
                </motion.div>
              ) : (
                <div className={`rounded-lg border border-dashed border-white/15 ${i >= 1 && i <= 4 ? 'h-full' : 'h-12'}`} />
              )}
            </AnimatePresence>
          )}
        />
      </div>

      <div className="mx-auto mt-4 min-h-[44px] max-w-[400px]">
        <AnimatePresence mode="wait">
          {ctx.revealed > 6 && (
            <motion.p
              key={typoOpen ? 'hint' : saved ? 'saved' : 'ok'}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="flex items-start gap-2.5 text-[13px] leading-snug text-ink-2"
            >
              <span className={`mt-[5px] size-2 shrink-0 rounded-full ${typoOpen ? 'bg-check' : 'bg-keep'}`} />
              {typoOpen ? (
                <span>
                  <span className="font-medium text-ink">Click pe „vizualzări”</span> și corectează direct. Orice alt text sau cifră se editează la fel.
                </span>
              ) : (
                <span>
                  <span className="font-medium text-ink">Corectat.</span> Doar cuvântul s-a schimbat; restul infograficului a rămas exact cum era.
                </span>
              )}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

function Editable({ value, onChange, flagged }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(value)
  const input = useRef(null)

  useEffect(() => {
    if (editing) input.current?.select()
  }, [editing])

  const commit = () => {
    const v = draft.trim()
    if (v && v !== value) onChange(v)
    setEditing(false)
  }

  if (editing) {
    return (
      <input
        ref={input}
        value={draft}
        size={Math.max(draft.length, 2)}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === 'Enter') commit()
          if (e.key === 'Escape') setEditing(false)
        }}
        className="-mx-1 max-w-full rounded bg-white/15 px-1 text-inherit outline-2 outline-wheat"
        style={{ font: 'inherit', letterSpacing: 'inherit' }}
        aria-label="Editează textul"
      />
    )
  }

  return (
    <button
      type="button"
      onClick={() => {
        setDraft(value)
        setEditing(true)
      }}
      className={`-mx-1 cursor-text rounded px-1 text-left transition-colors hover:bg-white/10 ${
        flagged ? 'underline decoration-[#F2B544] decoration-wavy decoration-[1.5px] underline-offset-4' : ''
      }`}
      style={{ font: 'inherit', letterSpacing: 'inherit' }}
      title="Click ca să editezi"
    >
      {value}
    </button>
  )
}
