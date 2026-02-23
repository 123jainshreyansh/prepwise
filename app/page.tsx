import { Navbar } from "@/components/landing/navbar"
import { Hero } from "@/components/landing/hero"
import { PlacementMarquee } from "@/components/landing/placement-marquee"
import { Features } from "@/components/landing/features"
import { HowItWorks } from "@/components/landing/how-it-works"
import { Metrics } from "@/components/landing/metrics"
import { Testimonials } from "@/components/landing/testimonials"
import { Pricing } from "@/components/landing/pricing"
import { CTA } from "@/components/landing/cta"
import { Footer } from "@/components/landing/footer"

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <PlacementMarquee />
        <Features />
        <HowItWorks />
        <Metrics />
        <Testimonials />
        <Pricing />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
