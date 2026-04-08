import { Clock, TrendingUp, Heart, Eye } from "lucide-react"

const benefits = [
  {
    icon: Clock,
    title: "Save Time",
    description:
      "Reduce time-to-hire by up to 50% with automated workflows and AI-powered candidate matching.",
  },
  {
    icon: TrendingUp,
    title: "Reduce Hiring Bottlenecks",
    description:
      "Identify and eliminate inefficiencies in your recruitment process with real-time analytics.",
  },
  {
    icon: Heart,
    title: "Improve Candidate Experience",
    description:
      "Keep candidates engaged with timely updates and a seamless application process.",
  },
  {
    icon: Eye,
    title: "Gain Visibility",
    description:
      "Get complete transparency into your recruitment pipeline with comprehensive reporting.",
  },
]

export function Benefits() {
  return (
    <section className="px-4 py-24 md:px-6 mb-[100px]">
      <div className="container mx-auto">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-[#279389] md:text-6xl">
            Why teams choose Smart.R
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            Join thousands of companies who have transformed their hiring process
          </p>
        </div>
        <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
          {benefits.map((benefit) => (
            <div key={benefit.title} className="flex gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-[#f3f3f3] text-primary-foreground">
                <benefit.icon className="size-6 text-[#279389] " />
              </div>
              <div>
                <h3 className="mb-2 text-lg font-semibold">{benefit.title}</h3>
                <p className="leading-relaxed text-muted-foreground">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
