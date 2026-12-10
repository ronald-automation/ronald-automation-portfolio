import { Header } from './components/Header'
import { HeroSection } from './components/HeroSection'
import { ApproachSection } from './components/ApproachSection'
import { ProjectsSection } from './components/ProjectsSection'
import { ServicesSection } from './components/ServicesSection'
import { ProcessSection } from './components/ProcessSection'
import { AboutSection } from './components/AboutSection'
import { FaqSection } from './components/FaqSection'
import { SiteFooter } from './components/SiteFooter'

export default function App() {
  return (
    <div className="min-h-screen bg-canvas">
      <Header />
      <main>
        <HeroSection />
        <ApproachSection />
        <ProjectsSection />
        <ServicesSection />
        <ProcessSection />
        <AboutSection />
        <FaqSection />
      </main>
      <SiteFooter />
    </div>
  )
}
