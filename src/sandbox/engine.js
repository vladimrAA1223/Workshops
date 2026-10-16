// Evaluează un proces construit de participant: fiecare pas, rezultatul și scorul.

const POINTS = { ok: 20, order: 6, waste: 0, harm: -10 }

export function evaluate(challenge, chain) {
  const byId = Object.fromEntries(challenge.blocks.map((b) => [b.id, b]))
  const before = new Set()
  const done = {}

  const slots = chain.map((id) => {
    const block = byId[id]
    let status = block.type === 'core' ? 'ok' : block.type
    let note = block.effect || null
    if (block.type === 'core') {
      const unmet = (block.needs || []).filter((n) => !before.has(n))
      // Un pas care se sprijină pe un pas făcut greșit nu poate fi complet corect.
      const shaky = (block.needs || []).filter((n) => before.has(n) && done[n] !== 'ok')
      if (!unmet.length && shaky.length) {
        status = 'order'
        note = `Se bazează pe ${shaky.map((n) => `„${byId[n].label}”`).join(', ')}, care nu e făcut corect.`
      }
      if (unmet.length) {
        status = 'order'
        const later = unmet.filter((n) => chain.includes(n))
        const absent = unmet.filter((n) => !chain.includes(n))
        note = [
          later.length ? `Trebuie să vină după: ${later.map((n) => `„${byId[n].label}”`).join(', ')}.` : '',
          absent.length ? `Îi lipsește pasul: ${absent.map((n) => `„${byId[n].label}”`).join(', ')}.` : '',
        ]
          .filter(Boolean)
          .join(' ')
      }
    }
    before.add(id)
    done[id] = status
    return { id, block, status, note }
  })

  const cores = challenge.blocks.filter((b) => b.type === 'core')
  const statusOf = Object.fromEntries(slots.map((s) => [s.id, s.status]))

  // Rezultatul: ce produce procesul, în ordinea firească a livrabilului
  const lines = [
    ...cores.map((b) => {
      const st = statusOf[b.id]
      if (!st) return { tone: 'missing', text: b.out.missing, label: b.label }
      return { tone: st, text: st === 'ok' ? b.out.ok : b.out.order || b.out.ok, label: b.label }
    }),
    ...slots
      .filter((s) => s.status === 'harm' || s.status === 'waste')
      .map((s) => ({ tone: s.status, text: s.block.effect, label: s.block.label })),
  ]

  const raw = slots.reduce((sum, s) => sum + POINTS[s.status], 0)
  const score = Math.max(0, Math.min(100, raw))

  return {
    slots,
    lines,
    score,
    coreOk: slots.filter((s) => s.status === 'ok').length,
    coreOrder: slots.filter((s) => s.status === 'order').length,
    harmful: slots.filter((s) => s.status === 'harm').length,
    wasteful: slots.filter((s) => s.status === 'waste').length,
    manual: slots.filter((s) => s.block.manual).length,
    missing: cores.filter((b) => !statusOf[b.id]),
    perfect: score === 100,
  }
}

// Ordinea de referință: pașii core într-o ordine care respectă toate dependențele
export function solution(challenge) {
  return challenge.blocks.filter((b) => b.type === 'core')
}
