// Aplicațiile care apar în banda „În culise”. Etichete cu numele scris întreg, nu logo-uri sau inițiale.

export const APPS = {
  file: { name: 'Fișier', bg: '#ECEDEA', fg: '#4B5368' },
  monitor: { name: 'Monitorizare', bg: '#FBEED3', fg: '#95600A' },
  socialinsider: { name: 'Socialinsider', bg: '#EFE8FB', fg: '#6234B5' },
  facebook: { name: 'Facebook', bg: '#E5EEFD', fg: '#1A5FD0' },
  web: { name: 'Web', bg: '#E2F3F1', fg: '#16706A' },
  drive: { name: 'Drive', bg: '#E4F2E9', fg: '#22764E' },
  sheets: { name: 'Sheets', bg: '#DDF0E3', fg: '#17633F' },
  docs: { name: 'Docs', bg: '#E5ECFC', fg: '#2E56C7' },
  gmail: { name: 'Gmail', bg: '#F9E6E3', fg: '#B3443A' },
  calendar: { name: 'Calendar', bg: '#E3EEFB', fg: '#2462B8' },
  slack: { name: 'Slack', bg: '#F1E5F0', fg: '#7A2F6E' },
  code: { name: 'Cod', bg: '#E8E9EE', fg: '#1B2233' },
  project: { name: 'Proiect Caraiman', bg: '#EEF0FE', fg: '#3E48C4' },
  figma: { name: 'Figma', bg: '#F3E8FD', fg: '#7A3BD1' },
  canva: { name: 'Canva', bg: '#E0F4F8', fg: '#0E7490' },
  // Pași interni, fără aplicație
  think: { name: 'Gândire', internal: true, bg: '#EEF0FE', fg: '#4F5BE8' },
  check: { name: 'Verificare', internal: true, bg: '#E4F2E9', fg: '#22764E' },
}

export function AppTag({ app, className = '' }) {
  const a = APPS[app] ?? APPS.file
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-md px-1.5 py-[3px] text-[11.5px] font-semibold leading-none ${className}`}
      style={{ background: a.bg, color: a.fg }}
    >
      {a.name}
    </span>
  )
}

export function AppDot({ app, className = '' }) {
  const a = APPS[app] ?? APPS.file
  return <span className={`inline-block size-2 shrink-0 rounded-full ${className}`} style={{ background: a.fg }} aria-hidden="true" />
}
