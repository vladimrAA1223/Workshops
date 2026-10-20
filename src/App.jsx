import { CONNECTOR_DEMOS, CORE_DEMOS } from './data'
import { ConnectorsInterlude, DemoSection, Footer, Hero, Intro, Nav } from './components/Chrome'
import { ProgressDock } from './components/Progress'
import Demo1Monitoring from './demos/Demo1Monitoring'
import Demo2Report from './demos/Demo2Report'
import Demo3Audit from './demos/Demo3Audit'
import Demo4Proposal from './demos/Demo4Proposal'
import Demo5Infographic from './demos/Demo5Infographic'
import Demo6Email from './demos/Demo6Email'
import DemoACalendar from './demos/DemoACalendar'
import DemoBMeeting from './demos/DemoBMeeting'
import DemoCComments from './demos/DemoCComments'
import { SandboxAfter, SandboxBefore, SandboxPage } from './sandbox/SandboxSection'

const COMPONENTS = {
  filtrare: Demo1Monitoring,
  raport: Demo2Report,
  audit: Demo3Audit,
  propunere: Demo4Proposal,
  infografic: Demo5Infographic,
  mail: Demo6Email,
  calendar: DemoACalendar,
  sedinta: DemoBMeeting,
  comentarii: DemoCComments,
}

const section = (d) => {
  const Demo = COMPONENTS[d.id]
  return (
    <DemoSection key={d.id} demo={d}>
      <Demo />
    </DemoSection>
  )
}

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '')
  if (path === '/sandbox') return <SandboxPage part="inainte" />
  if (path === '/sandbox/dupa') return <SandboxPage part="dupa" />

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Intro />
        <SandboxBefore />
        {CORE_DEMOS.map(section)}
        <ConnectorsInterlude />
        {CONNECTOR_DEMOS.map(section)}
        <SandboxAfter />
      </main>
      <Footer />
      <ProgressDock />
    </>
  )
}
