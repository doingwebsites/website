import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Features } from "@/components/features"
import { HowItWorks } from "@/components/how-it-works"
import { DashboardShowcase } from "@/components/dashboard-showcase"
import { Benefits } from "@/components/benefits"
import { Testimonials } from "@/components/testimonials"
import { FAQ } from "@/components/faq"
import { CTABanner } from "@/components/cta-banner"
import { Footer } from "@/components/footer"
import { ProductShowcase } from "@/components/product-showcase"
import { StatsSection } from "@/components/stats-section"
import { ScrollReveal } from "@/components/animated.orbs"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />

        <ScrollReveal>
          <ProductShowcase />
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <StatsSection />
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <Features />
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <HowItWorks />
        </ScrollReveal>

        <ScrollReveal delay={0.25}>
          <DashboardShowcase />
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <Benefits />
        </ScrollReveal>

        <ScrollReveal delay={0.35}>
          <Testimonials />
        </ScrollReveal>

        <ScrollReveal delay={0.4}>
          <FAQ />
        </ScrollReveal>

        <ScrollReveal delay={0.45}>
          <CTABanner />
        </ScrollReveal>
      </main>
      <Footer />
    </div>
  )
}