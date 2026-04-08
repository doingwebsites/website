"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, MessageSquare, Zap, BarChart3 } from "lucide-react";
import { useState } from "react";

const features = [
  {
    id: "Candidates",
    icon: Users,
    title: "Candidate Pipeline",
    description:
      "Visualize your entire hiring funnel with drag-and-drop kanban boards. Track candidates from application to offer seamlessly. ",
  },
  {
    id: "Team",
    icon: MessageSquare,
    title: "Team Collaboration",
    description:
      "Share feedback, compare candidates, and make hiring decisions together. Keep everyone aligned with @mentions and comments.",
  },
  {
    id: "Automation",
    icon: Zap,
    title: "Automated Workflows",
    description:
      "Eliminate repetitive tasks with smart automation. Auto-schedule interviews, send follow-ups, and move candidates automatically.",
  },
  {
    id: "Reporting",
    icon: BarChart3,
    title: "Reporting & Analytics",
    description:
      "Get actionable insights into your hiring process. Track time-to-hire, source effectiveness, and team performance.",
  },
];

const tabs = ["Candidates", "Team", "Automation", "Reporting"];

export function Features() {
  const [activeTab, setActiveTab] = useState("Candidates");

  const activeFeature = features.find((f) => f.id === activeTab)!;

  return (
    <section id="product" className="bg-transparent px-4 py-24 md:px-6 mb-[150px]">
      <div className="container mx-auto">
        <div className="mx-auto mb-16 max-w-5xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-[#279389] md:text-6xl">
            Everything you need to hire smarter
          </h2>
        </div>

        {/* Tab Buttons */}
        <div className="mb-12 flex justify-center">
          <div className="inline-flex items-center rounded-full bg-[#f1f1f1] p-1 shadow-sm">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`rounded-full px-6 py-2.5 text-sm font-medium transition-all duration-200 ${activeTab === tab
                    ? "bg-[#279389] text-[#fff] shadow-sm"
                    : "text-[#9b9b9b] hover:text-[#666] hover:bg-white/50"
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Animated Feature Card */}
        <div className="mx-auto max-w-3xl">
          <div
            key={activeTab}
            className="animate-in fade-in-0 slide-in-from-bottom-4 duration-500"
          >
            <Card className="border-0 bg-white/70 backdrop-blur-md shadow-none rounded-3xl p-10"> 
              <CardHeader>
                <div className="mb-8 flex size-32 items-center justify-center rounded-2xl bg-gradient-to-br from-[#279389]/10 to-white mx-auto">
                  <activeFeature.icon className="size-20 text-[#279389]" />
                </div>
                <CardTitle className="text-center text-4xl font-semibold tracking-tight text-gray-900">
                  {activeFeature.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center pt-4">
                <CardDescription className="text-[17px] leading-relaxed text-gray-600 max-w-2xl mx-auto">
                  {activeFeature.description}
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}