import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/sections/hero"
import { BenefitsSection } from "@/components/sections/benefits"
import { AboutSection } from "@/components/sections/about"
import { AttractionsSection } from "@/components/sections/attractions"
import { BirthdaySection } from "@/components/sections/birthday"
import { PricingSection } from "@/components/sections/pricing"
import { BookingSection } from "@/components/sections/booking"
import { TestimonialsSection } from "@/components/sections/testimonials"
import { GallerySection } from "@/components/sections/gallery"
import { SafetyFaqSection } from "@/components/sections/safety-faq"
import { ContactSection } from "@/components/sections/contact"
import { Footer } from "@/components/sections/footer"

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <HeroSection />
        <BenefitsSection />
        <AboutSection />
        <AttractionsSection />
        <BirthdaySection />
        <PricingSection />
        <BookingSection />
        <TestimonialsSection />
        <GallerySection />
        <SafetyFaqSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
