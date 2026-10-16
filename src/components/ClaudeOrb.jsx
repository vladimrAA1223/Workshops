import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

const CORE =
  'radial-gradient(circle at 34% 28%, #ffffff 0%, #dfe2ff 14%, #8790f6 46%, #4651d6 78%, #2d3596 100%)'

/** Prezența lui Claude: un nucleu calm care respiră, se aprinde când lucrează și pulsează la fiecare element primit. */
export default function ClaudeOrb({ phase = 'idle', beat = 0, size = 84 }) {
  const reduce = useReducedMotion()
  const active = phase === 'gathering' || phase === 'thinking' || phase === 'building'
  const thinking = phase === 'thinking'

  return (
    <div className="relative shrink-0" style={{ width: size, height: size }} aria-hidden="true">
      <motion.div
        className="absolute rounded-full"
        style={{
          inset: -size * 0.5,
          background:
            'radial-gradient(closest-side, rgba(79,91,232,.34), rgba(79,91,232,.12) 55%, rgba(79,91,232,0))',
        }}
        animate={
          reduce
            ? { opacity: active ? 0.9 : 0.5 }
            : {
                opacity: thinking ? [0.7, 1, 0.7] : active ? 0.9 : [0.42, 0.6, 0.42],
                scale: thinking ? [0.95, 1.1, 0.95] : 1,
              }
        }
        transition={{ duration: thinking ? 1.4 : 4.8, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="absolute inset-0 rounded-full border border-accent/20 bg-surface/60" />
      <div className="absolute rounded-full border border-accent/10" style={{ inset: '12%' }} />

      <div
        className="orb-ring absolute inset-0 rounded-full transition-opacity duration-500"
        style={{
          opacity: active ? 1 : 0,
          background:
            'conic-gradient(from 0deg, rgba(79,91,232,0) 0deg, rgba(79,91,232,0) 210deg, rgba(79,91,232,.95) 345deg, rgba(79,91,232,0) 360deg)',
          WebkitMask: 'radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 2px))',
          mask: 'radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 2px))',
        }}
      />

      <motion.div
        key={beat}
        className="absolute rounded-full"
        style={{
          inset: '24%',
          background: CORE,
          boxShadow: '0 8px 22px -8px rgba(61,71,201,.7), inset 0 -5px 12px rgba(20,24,90,.28)',
        }}
        initial={{ scale: beat && !reduce ? 1.13 : 1 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 320, damping: 15 }}
      />

      <AnimatePresence>
        {phase === 'done' && (
          <motion.div
            className="absolute -bottom-0.5 -right-0.5 grid size-6 place-items-center rounded-full bg-keep text-white ring-[3px] ring-surface"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 420, damping: 22 }}
          >
            <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3.5 8.5l3 3 6-7" />
            </svg>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function OrbMark({ size = 22 }) {
  return (
    <span
      className="inline-block shrink-0 rounded-full"
      style={{ width: size, height: size, background: CORE, boxShadow: '0 3px 8px -3px rgba(61,71,201,.6)' }}
      aria-hidden="true"
    />
  )
}
