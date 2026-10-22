import { PACKS } from './data'
import { DemoSection, Footer, Hero, Intro, Nav, PackIntro } from './components/Chrome'
import { ProgressDock } from './components/Progress'
import { ConnectorsSection, NextStepSection, ProjectsGuideSection } from './components/Sections'
import ConnectorsPage from './pages/ConnectorsPage'
import Demo1Monitoring from './demos/Demo1Monitoring'
import Demo2Report from './demos/Demo2Report'
import Demo3Audit from './demos/Demo3Audit'
import Demo4Proposal from './demos/Demo4Proposal'
import Demo5Infographic from './demos/Demo5Infographic'
import Demo6Email from './demos/Demo6Email'
import DemoACalendar from './demos/DemoACalendar'
import DemoBMeeting from './demos/DemoBMeeting'
import DemoCComments from './demos/DemoCComments'
import DemoContract from './demos/DemoContract'
import DemoLiveVisual from './demos/DemoLiveVisual'
import DemoCQuestions from './demos/DemoCQuestions'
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
  contract: DemoContract,
  vizual: DemoLiveVisual,
  intrebari: DemoCQuestions,
}

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '')
  if (path === '/sandbox') return <SandboxPage part="inainte" />
  if (path === '/sandbox/dupa') return <SandboxPage part="dupa" />
  if (path === '/conectori') return <ConnectorsPage />

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Intro />
        <SandboxBefore />
        {PACKS.map((p) => (
          <div key={p.id}>
            <PackIntro pack={p} />
            {p.items.map((d) => {
              const Demo = COMPONENTS[d.id]
              return (
                <DemoSection key={d.id} demo={d} pack={p}>
                  <Demo />
                </DemoSection>
              )
            })}
          </div>
        ))}
        <ConnectorsSection />
        <SandboxAfter />
        <NextStepSection />
        <ProjectsGuideSection />
      </main>
      <Footer />
      <ProgressDock />
    </>
  )
}
