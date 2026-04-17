import { Hero } from '../components/Hero'
import { LogosSection } from '../components/LogosSection'
import { About } from '../components/About'
import { Impact } from '../components/Impact'
import { HowItWorks } from '../components/HowItWorks'
import { WhoCanParticipate } from '../components/WhoCanParticipate'
import { ImpactWall } from '../components/ImpactWall'
import { VideoSection } from '../components/VideoSection'
import { FinalCTA } from '../components/FinalCTA'
import { Footer } from '../components/Footer'
import { Navbar } from '../components/Navbar'

export function LandingPage() {
  return (
    <>
      <Navbar />
      <Hero />
      <VideoSection />
      <About />
      <Impact />
      <HowItWorks />
      <WhoCanParticipate />
      <ImpactWall />
      <FinalCTA />
      <LogosSection />
      <Footer />
    </>
  )
}

