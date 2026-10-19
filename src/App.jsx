import { DEMOS } from './data'
import { DemoSection, Footer, Hero, Intro, Nav } from './components/Chrome'
import Demo1Monitoring from './demos/Demo1Monitoring'
import Demo2Report from './demos/Demo2Report'
import Demo3Audit from './demos/Demo3Audit'
import Demo4Proposal from './demos/Demo4Proposal'
import Demo5Infographic from './demos/Demo5Infographic'
import Demo6Email from './demos/Demo6Email'
import DemoABrief from './demos/DemoABrief'
import DemoBSparring from './demos/DemoBSparring'
import DemoCQuestions from './demos/DemoCQuestions'
import ExtraIntro from './components/ExtraIntro'
import { EXTRA_DEMOS } from './data-noi'
import { SandboxAfter, SandboxBefore, SandboxPage } from './sandbox/SandboxSection'

const COMPONENTS = {
  filtrare: Demo1Monitoring,
  raport: Demo2Report,
  audit: Demo3Audit,
  propunere: Demo4Proposal,
  infografic: Demo5Infographic,
  mail: Demo6Email,
  'brief-ore': DemoABrief,
  sparring: DemoBSparring,
  intrebari: DemoCQuestions,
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
        {DEMOS.map((d) => {
          const Demo = COMPONENTS[d.id]
          return (
            <DemoSection key={d.id} demo={d}>
              <Demo />
            </DemoSection>
          )
        })}
        <SandboxAfter />
        <ExtraIntro />
        {EXTRA_DEMOS.map((d) => {
          const Demo = COMPONENTS[d.id]
          return (
            <DemoSection key={d.id} demo={d}>
              <Demo />
            </DemoSection>
          )
        })}
      </main>
      <Footer />
    </>
  )
}
