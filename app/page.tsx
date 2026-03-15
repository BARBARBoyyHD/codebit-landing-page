import { Navbar } from '@/components/navbar'
import { HeroSection } from '@/components/hero-section'
import { ServicesSection } from '@/components/services-section'
import { FeaturesSection } from '@/components/features-section'
import { TentangSection } from '@/components/tentang-section'
import { PortfolioSection } from '@/components/portfolio-section'
import { CTASection } from '@/components/cta-section'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <FeaturesSection />
      <TentangSection />
      <PortfolioSection />
      <CTASection />
      <Footer />
    </main>
  )
}
