import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { LogoMarquee } from './components/LogoMarquee'
import { Capabilities } from './components/sections/Capabilities'
import { Platforms } from './components/sections/Platforms'
import { Workspaces } from './components/sections/Workspaces'
import { Mcp } from './components/sections/Mcp'
import { Budget } from './components/sections/Budget'
import { Roadmap } from './components/sections/Roadmap'
import { Manifesto } from './components/sections/Manifesto'
import { FinalCta } from './components/sections/FinalCta'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <LogoMarquee />
        <Capabilities />
        <Platforms />
        <Workspaces />
        <Mcp />
        <Budget />
        <Roadmap />
        <Manifesto />
        <FinalCta />
      </main>
      <Footer />
    </>
  )
}
