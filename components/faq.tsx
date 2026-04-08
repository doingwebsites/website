"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "How long does it take to set up Smart.R?",
    answer:
      "Most teams are up and running within a day. Our onboarding team will help you import your existing data and configure the system to match your hiring workflow.",
  },
  {
    question: "Can I import data from my current ATS?",
    answer:
      "Yes! We support imports from all major ATS platforms including Greenhouse, Lever, Workday, and more. Our team will help ensure a smooth transition.",
  },
  {
    question: "Is Smart.R compliant with GDPR and other privacy regulations?",
    answer:
      "Absolutely. We take data privacy seriously and are fully compliant with GDPR, CCPA, and other major privacy regulations. All data is encrypted at rest and in transit.",
  },
  {
    question: "What kind of support do you offer?",
    answer:
      "All plans include email support with fast response times. Pro and Enterprise plans include dedicated account managers and priority phone support.",
  },
  {
    question: "Can I try Smart.R before committing?",
    answer:
      "Yes! We offer a 14-day free trial with full access to all features. No credit card required to get started.",
  },
]

export function FAQ() {
  return (
    <section id="faq" className="px-4 py-24 md:px-6 mb-[100px]">
      <div className="container mx-auto">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-[#279389] md:text-6xl">
            Frequently asked questions
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            Everything you need to know about Smart.R
          </p>
        </div>
        <div className="mx-auto max-w-2xl">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
