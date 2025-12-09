import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { HeroLanding } from "@/components/hero-landing"
import { InfrastructureSection } from "@/components/infrastructure-section"
import { BenefitsSection } from "@/components/benefits-section"
import { FinalCTALanding } from "@/components/final-cta-landing"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroLanding />
      <InfrastructureSection />
      <BenefitsSection />
      <FinalCTALanding />
      <Footer />
    </main>
  )
}
