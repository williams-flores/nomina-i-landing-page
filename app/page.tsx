import { HeroSection } from "@/components/hero-section"
import { InfoSection } from "@/components/info-section"
import { TargetAudienceSection } from "@/components/target-audience-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { FaqSection } from "@/components/faq-section"
import { CtaSection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-white flex flex-col pt-[64px]">
      <HeroSection />
      <InfoSection />
      <TargetAudienceSection />
      <TestimonialsSection />
      <FaqSection />
      <CtaSection />
      <Footer />
    </main>
  )
}
