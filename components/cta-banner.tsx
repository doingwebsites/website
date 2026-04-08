import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function CTABanner() {
  return (
    <section className="bg-[#f3f3f3] px-4 py-24 text-primary-foreground md:px-6 ">
      <div className="container mx-auto text-center">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-balance text-3xl font-bold tracking-tight md:text-4xl text-[#279389]">
            Ready to transform your hiring?
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground text-lg opacity-90">
            Join thousands of companies using Smart.R to hire faster and smarter.
            Start your free trial today.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              size="lg"
              variant="secondary"
              className="min-w-[160px] rounded-full px-8 bg-[#279389] text-white"
            >
              Book a Demo
              <ArrowRight className="ml-2 size-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="min-w-[160px] rounded-full border-primary-foreground/30 bg-transparent px-8 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground bg-white text-black"
            >
              Start Free Trial
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
