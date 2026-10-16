export const EASE = [0.22, 1, 0.36, 1]

// Format românesc: 22.215 și 0,07. Construit manual ca să nu depindă de regulile Intl de grupare.
export function fmt(n, decimals = 0) {
  const neg = n < 0
  const [int, dec] = Math.abs(n).toFixed(decimals).split('.')
  const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, '.')
  return (neg ? '−' : '') + grouped + (dec ? ',' + dec : '')
}
