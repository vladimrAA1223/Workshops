import { useEffect, useState } from 'react'
import { animate, useReducedMotion } from 'framer-motion'
import { EASE, fmt } from '../lib'

const TONES = {
  keep: 'bg-keep-soft text-keep',
  check: 'bg-check-soft text-check',
  drop: 'bg-drop-soft text-drop',
  accent: 'bg-accent-soft text-accent',
  neutral: 'bg-paper text-ink-2',
}

export function Tag({ tone = 'neutral', children, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-[3px] text-[12px] font-medium leading-none ${TONES[tone]} ${className}`}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {children}
    </span>
  )
}

export function CountUp({ value, decimals = 0, duration = 1.1, delay = 0 }) {
  const reduce = useReducedMotion()
  const [v, setV] = useState(reduce ? value : 0)
  useEffect(() => {
    if (reduce) {
      setV(value)
      return
    }
    const c = animate(0, value, { duration, delay, ease: EASE, onUpdate: setV })
    return () => c.stop()
  }, [value, reduce, duration, delay])
  return <span className="tabular-nums">{fmt(v, decimals)}</span>
}
