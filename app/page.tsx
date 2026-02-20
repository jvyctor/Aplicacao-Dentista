import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { AuthoritySection } from "@/components/authority-section"
import { ProceduresSection } from "@/components/procedures-section"
import { BeforeAfterSection } from "@/components/before-after-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { AboutSection } from "@/components/about-section"
import { LocationSection } from "@/components/location-section"
import { CtaSection } from "@/components/cta-section"
import { Footer } from "@/components/footer"
import { WhatsAppFloat } from "@/components/whatsapp-float"

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AuthoritySection />
        <ProceduresSection />
        <BeforeAfterSection />
        <TestimonialsSection />
        <AboutSection />
        <LocationSection />
        <CtaSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
