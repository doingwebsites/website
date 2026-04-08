"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, MessageSquare, Zap, BarChart3 } from "lucide-react"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

const features = [
  {
    id: "Candidates",
    icon: Users,
    title: "Candidate Pipeline",
    description:
      "Visualize your entire hiring funnel with drag-and-drop kanban boards. Track candidates from application to offer seamlessly.",
    color: "violet"
  },
  {
    id: "Team",
    icon: MessageSquare,
    title: "Team Collaboration",
    description:
      "Share feedback, compare candidates, and make hiring decisions together. Keep everyone aligned with @mentions and comments.",
    color: "cyan"
  },
  {
    id: "Automation",
    icon: Zap,
    title: "Automated Workflows",
    description:
      "Eliminate repetitive tasks with smart automation. Auto-schedule interviews, send follow-ups, and move candidates automatically.",
    color: "amber"
  },
  {
    id: "Reporting",
    icon: BarChart3,
    title: "Reporting & Analytics",
    description:
      "Get actionable insights into your hiring process. Track time-to-hire, source effectiveness, and team performance.",
    color: "rose"
  },
]

const tabs = ["Candidates", "Team", "Automation", "Reporting"]

export function Features() {
  const [activeTab, setActiveTab] = useState("Candidates")
  const activeFeature = features.find((f) => f.id === activeTab)!

  const colorMap: Record<string, string> = {
    violet: "from-violet-500 to-purple-600",
    cyan: "from-cyan-500 to-blue-600",
    amber: "from-amber-500 to-orange-600",
    rose: "from-rose-500 to-pink-600"
  }

  const bgColorMap: Record<string, string> = {
    violet: "bg-violet-500/10",
    cyan: "bg-cyan-500/10",
    amber: "bg-amber-500/10",
    rose: "bg-rose-500/10"
  }

  return (
    <section id="product" className="relative px-4 py-24 md:px-6 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-zinc-950" />
      <div className="absolute inset-0 grid-pattern" />
      <div className="orb orb-violet w-[400px] h-[400px] top-0 right-1/4 opacity-30" />
      <div className="orb orb-cyan w-[300px] h-[300px] bottom-0 left-1/4 opacity-20" style={{ animationDelay: "3s" }} />

      <div className="container relative mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <h2 className="text-balance text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl">
            Everything you need to
            <br /><span className="gradient-text">hire smarter</span>
          </h2>
        </motion.div>

        {/* Tab Buttons - Pill style */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-12 flex justify-center"
        >
          <div className="inline-flex items-center rounded-full bg-zinc-900 border border-zinc-800 p-1.5">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative rounded-full px-6 py-2.5 text-sm font-medium transition-all duration-300 ${
                  activeTab === tab
                    ? "text-white"
                    : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                {activeTab === tab && (
                  <motion.div
                    layoutId="activeFeatureTab"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-500 to-cyan-500 shadow-lg shadow-violet-500/25"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Animated Feature Card */}
        <div className="mx-auto max-w-4xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              transition={{ duration: 0.4 }}
            >
              <Card className="border-zinc-800 glass-card rounded-3xl overflow-hidden">
                <CardHeader className="pb-4 pt-12 px-12">
                  <motion.div 
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.3 }}
                    className={`mb-8 flex size-24 items-center justify-center rounded-3xl bg-gradient-to-br ${colorMap[activeFeature.color]} mx-auto shadow-lg shadow-${activeFeature.color}-500/25`}
                  >
                    <activeFeature.icon className="size-12 text-white" />
                  </motion.div>
                  <CardTitle className="text-center text-3xl md:text-4xl font-bold tracking-tight text-white">
                    {activeFeature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center px-12 pb-12">
                  <CardDescription className="text-lg leading-relaxed text-zinc-400 max-w-2xl mx-auto">
                    {activeFeature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Feature grid below */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto mt-16 max-w-5xl"
        >
          <div className="grid gap-4 md:grid-cols-4">
            {features.map((feature) => (
              <motion.button
                key={feature.id}
                onClick={() => setActiveTab(feature.id)}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className={`group text-left p-6 rounded-2xl transition-all border ${
                  activeTab === feature.id
                    ? "bg-zinc-800/80 border-violet-500/50"
                    : "bg-zinc-900/50 border-zinc-800 hover:bg-zinc-800/50 hover:border-zinc-700"
                }`}
              >
                <div className={`mb-4 flex size-12 items-center justify-center rounded-xl bg-gradient-to-br ${colorMap[feature.color]} text-white shadow-lg`}>
                  <feature.icon className="size-6" />
                </div>
                <h3 className="font-semibold text-white">{feature.title}</h3>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
