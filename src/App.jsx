import { DEMOS } from './data'
import { DemoSection, Footer, Hero, Intro, Nav } from './components/Chrome'
import Demo1Monitoring from './demos/Demo1Monitoring'
import Demo2Report from './demos/Demo2Report'
import Demo3Audit from './demos/Demo3Audit'
import Demo4Proposal from './demos/Demo4Proposal'
import Demo5Infographic from './demos/Demo5Infographic'
import Demo6Email from './demos/Demo6Email'
import { SandboxPage, SandboxSection } from './sandbox/SandboxSection'

const COMPONENTS = {
  filtrare: Demo1Monitoring,
  raport: Demo2Report,
  audit: Demo3Audit,
  propunere: Demo4Proposal,
  infografic: Demo5Infographic,
  mail: Demo6Email,
}

export default function App() {
  if (window.location.pathname.replace(/\/+$/, '') === '/sandbox') return <SandboxPage />

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Intro />
        {DEMOS.map((d) => {
          const Demo = COMPONENTS[d.id]
          return (
            <DemoSection key={d.id} demo={d}>
              <Demo />
            </DemoSection>
          )
        })}
        <SandboxSection />
      </main>
      <Footer />
    </>
  )
}
