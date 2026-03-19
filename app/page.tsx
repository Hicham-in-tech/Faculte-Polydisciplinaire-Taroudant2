import Topbar from '@/components/Topbar'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Stats from '@/components/Stats'
import About from '@/components/About'
import Departments from '@/components/Departments'
import Formations from '@/components/Formations'
import Actualites from '@/components/Actualites'
import AvisSection from '@/components/AvisSection'
import Values from '@/components/Values'
import ResearchCta from '@/components/ResearchCta'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Topbar />
      <Navbar />
      <Hero />
      <Stats />
      <About />
      <Departments />
      <Formations />
      <Actualites />
      <AvisSection />
      <Values />
      <ResearchCta />
      <Footer />
    </>
  )
}
