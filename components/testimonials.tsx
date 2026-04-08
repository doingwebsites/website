"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

const testimonials = [
  {
    quote: "Smart.R has completely transformed how we hire. We've reduced our time-to-hire by 40% and our hiring managers love the collaboration features.",
    author: "Sarah Chen",
    role: "VP of People",
    company: "TechCorp",
    initials: "SC",
  },
  {
    quote: "The AI-powered screening saves us hours every week. We can now focus on building relationships with top candidates instead of sifting through resumes.",
    author: "Michael Rodriguez",
    role: "Talent Acquisition Lead",
    company: "Innovate Inc",
    initials: "MR",
  },
  {
    quote: "Finally, an ATS that doesn't feel like it was built in 2005. The interface is intuitive and our entire team was onboarded in under a day.",
    author: "Emma Thompson",
    role: "HR Director",
    company: "GrowthStartup",
    initials: "ET",
  },
  {
    quote: "The pipeline view is incredibly powerful. We went from chaotic spreadsheets to a clean, visual hiring process that everyone actually enjoys using.",
    author: "David Kim",
    role: "Head of Talent",
    company: "Nexus Labs",
    initials: "DK",
  },
  {
    quote: "Integration with our existing tools was seamless. The automation features have cut our manual work by more than half.",
    author: "Priya Patel",
    role: "Recruiting Manager",
    company: "ScaleFlow",
    initials: "PP",
  },
  {
    quote: "Best investment we've made in HR tech. Our offer acceptance rate increased significantly after switching to Smart.R.",
    author: "James Okoro",
    role: "Chief People Officer",
    company: "Vanguard Health",
    initials: "JO",
  },
];

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % (testimonials.length - 2));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + (testimonials.length - 2)) % (testimonials.length - 2));
  };

  return (
    <section className="bg-muted/30 px-4 py-24 md:px-6 mb-[100px]">
      <div className="container mx-auto">
        <div className="mx-auto mb-16 max-w-5xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-[#279389] md:text-6xl">
            Loved by hiring teams everywhere
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            See what our customers have to say about Smart.R
          </p>
        </div>

        <div className="relative mx-auto max-w-5xl">
          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute -left-5 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-lg hover:bg-gray-50 md:flex"
          >
            <ChevronLeft className="h-6 w-6 text-gray-600" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute -right-5 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-lg hover:bg-gray-50 md:flex"
          >
            <ChevronRight className="h-6 w-6 text-gray-600" />
          </button>

          {/* Testimonials Container */}
          <div className="overflow-hidden">
            <div
              className="flex gap-6 transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(-${currentIndex * 33.33}%)`,
              }}
            >
              {testimonials.map((testimonial, index) => (
                <div key={index} className="w-full min-w-[100%] md:min-w-[50%] lg:min-w-[33.333%]">
                  <Card className="border-0 bg-background h-full">
                    <CardContent className="pt-6">
                      <blockquote className="mb-6 text-muted-foreground leading-relaxed">
                        &ldquo;{testimonial.quote}&rdquo;
                      </blockquote>
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarFallback className="bg-[#279389] text-white">
                            {testimonial.initials}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-semibold">{testimonial.author}</p>
                          <p className="text-xs text-muted-foreground">
                            {testimonial.role}, {testimonial.company}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}