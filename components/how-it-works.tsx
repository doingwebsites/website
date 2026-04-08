"use client";

import { FileText, Search, Users, CheckCircle2, UserCheck, Briefcase, ShieldCheck, Award } from "lucide-react";
import { useState } from "react";

const allSteps = {
  "Recruiter": [
    {
      icon: FileText,
      step: "01",
      title: "Post Jobs",
      description: "Create compelling job listings and distribute them across multiple job boards with a single click.",
    },
    {
      icon: Search,
      step: "02",
      title: "Receives Applicants",
      description: "AI-powered screening helps you quickly identify top candidates and filter out unqualified applicants.",
    },
    {
      icon: Users,
      step: "03",
      title: "Moves through statuses",
      description: "Schedule interviews, collect team feedback, and keep all stakeholders aligned.",
    },
    {
      icon: CheckCircle2,
      step: "04",
      title: "Schedule interviews",
      description: "Make data-driven decisions and extend offers to the best candidates faster.",
    },
  ],
  "HR": [
    {
      icon: UserCheck,
      step: "01",
      title: "Reviews candidates",
      description: "Build and maintain a strong pipeline of pre-vetted candidates.",
    },
    {
      icon: Briefcase,
      step: "02",
      title: "Gives comments",
      description: "Analyze hiring needs and align recruitment with business goals.",
    },
    {
      icon: Users,
      step: "03",
      title: "Participates in interviews",
      description: "Facilitate collaboration between hiring managers and recruiters.",
    },
    {
      icon: Award,
      step: "04",
      title: "Receives reminders",
      description: "Ensure hiring processes meet legal and diversity requirements.",
    },
  ],
  "Administrator": [
    {
      icon: ShieldCheck,
      step: "01",
      title: "Manages roles",
      description: "Set up roles, permissions, and company-wide hiring workflows.",
    },
    {
      icon: Users,
      step: "02",
      title: "Workflows",
      description: "Manage team access and permissions across the platform.",
    },
    {
      icon: FileText,
      step: "03",
      title: "Company settings",
      description: "Configure automated rules, notifications, and integrations.",
    },
    {
      icon: Award,
      step: "04",
      title: "Data",
      description: "Monitor platform usage, performance, and generate reports.",
    },
  ],
} as const;

const tabs = ["Recruiter", "HR", "Administrator"] as const;

type TabType = (typeof tabs)[number];

export function HowItWorks() {
  const [activeTab, setActiveTab] = useState<TabType>("Recruiter");

  const currentSteps = allSteps[activeTab];

  return (
    <section className="px-4 py-24 md:px-6 mb-[100px]">
      <div className="container mx-auto">
        <div className="mx-auto mb-16 text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-[#279389] md:text-6xl">
            How it works
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            Tailored experience for every role
          </p>
        </div>

        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-start">

            {/* LEFT SIDE - Vertical Tabs with Big "For" */}
            <div className="lg:w-96 flex-shrink-0">
              <div className="sticky top-8">
                <div className="mb-6">
                  <span className="text-3xl font-bold text-[#279389] tracking-tighter">For</span>
                </div>

                <div className="space-y-3">
                  {tabs.map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`w-full text-left px-8 py-5 rounded-3xl font-semibold text-4xl transition-all duration-200 ${
                        activeTab === tab
                          ? "bg-transparent text-[#279389]  scale-[1.02]"
                          : "bg-[#f8f8f8] hover:bg-white hover:shadow text-gray-700"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT SIDE - Centered Steps */}
            <div className="flex-1 flex justify-center">
              <div
                key={activeTab}
                className="animate-in fade-in-0 slide-in-from-bottom-4 duration-500 w-full max-w-2xl"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  {currentSteps.map((item, index) => (
                    <div
                      key={index}
                      className="group bg-white border border-gray-100 rounded-3xl p-8 hover:border-[#279389]/30 hover:shadow-xl transition-all duration-300"
                    >
                      <div className="flex items-start gap-5">
                        <div className="flex size-14 items-center justify-center rounded-2xl bg-[#279389]/10 text-[#279389] group-hover:scale-110 transition-transform">
                          <item.icon className="size-7" />
                        </div>
                        <div>
                          <span className="text-sm font-mono font-bold text-[#279389]">
                            STEP {item.step}
                          </span>
                          <h3 className="mt-2 text-xl font-semibold text-gray-900">
                            {item.title}
                          </h3>
                          <p className="mt-3 text-[15px] leading-relaxed text-gray-600">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}