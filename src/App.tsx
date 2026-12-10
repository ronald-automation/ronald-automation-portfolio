import { Header } from './components/Header'
import { HeroSection } from './components/HeroSection'
import { ApproachSection } from './components/ApproachSection'
import { ProjectsSection } from './components/ProjectsSection'
import { SiteFooter } from './components/SiteFooter'

export default function App() {
  return (
    <div className="min-h-screen bg-canvas">
      <Header />
      <main>
        <HeroSection />
        <ApproachSection />
        <ProjectsSection />
      </main>
      <SiteFooter />
    </div>
  )
}
