"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Play, Sparkles } from "lucide-react"
import Image from "next/image"
import { motion } from "framer-motion"

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden px-4 pt-32 pb-20 md:pt-40 md:pb-32 bg-gradient-hero">
      {/* Animated orbs */}
      <div className="orb orb-violet w-[500px] h-[500px] -top-48 -left-48" />
      <div className="orb orb-cyan w-[400px] h-[400px] top-1/3 -right-32" style={{ animationDelay: "2s" }} />
      <div className="orb orb-purple w-[300px] h-[300px] bottom-20 left-1/4" style={{ animationDelay: "4s" }} />
      
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 grid-pattern opacity-50" />
      
      {/* Noise texture */}
      <div className="absolute inset-0 noise-overlay pointer-events-none" />
      
      <div className="container relative mx-auto">
        <div className="mx-auto max-w-5xl text-center">
          {/* Announcement badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8 inline-flex items-center gap-2 rounded-full bg-violet-500/10 border border-violet-500/20 px-4 py-2 text-sm font-medium text-violet-300"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-500" />
            </span>
            Built by recruiters, for recruiters
          </motion.div>

          {/* Main headline - Big and bold like the inspiration */}
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-balance text-5xl font-bold tracking-tight text-white md:text-7xl lg:text-8xl"
          >
            The All-in-One
            <br />
            <span className="gradient-text">AI-Powered ATS.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mt-8 max-w-xl text-pretty text-xl text-zinc-400 md:text-2xl"
          >
            From candidate sourcing to hire in one go.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Button 
              size="lg"
              className="group min-w-[200px] btn-primary rounded-full px-8 py-7 text-lg font-semibold text-white"
            >
              Book a Demo
              <ArrowRight className="ml-2 size-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="min-w-[200px] btn-secondary rounded-full px-8 py-7 text-lg font-semibold text-zinc-300"
            >
              <Play className="mr-2 size-5 text-violet-400" />
              Watch Demo
            </Button>
          </motion.div>

          {/* Social proof */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-20"
          >
            <p className="text-sm text-zinc-500 mb-8">Trusted by forward-thinking teams</p>
            <div className="flex items-center justify-center gap-12 flex-wrap opacity-40">
              <div className="h-6 w-20 rounded bg-zinc-700" />
              <div className="h-6 w-24 rounded bg-zinc-700" />
              <div className="h-6 w-16 rounded bg-zinc-700" />
              <div className="h-6 w-20 rounded bg-zinc-700" />
              <div className="h-6 w-24 rounded bg-zinc-700" />
            </div>
          </motion.div>
        </div>

        {/* Dashboard Preview - Cinematic with gradient border */}
        <motion.div 
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mx-auto mt-24 max-w-6xl"
        >
          <div className="relative">
            {/* Glow effect behind */}
            <div className="absolute -inset-4 bg-gradient-to-r from-violet-500/20 via-cyan-500/20 to-violet-500/20 rounded-3xl blur-2xl opacity-60" />
            
            {/* Main card with gradient border */}
            <div className="gradient-border relative">
              <div className="bg-zinc-900 rounded-xl overflow-hidden">
                {/* Browser chrome */}
                <div className="flex items-center gap-3 bg-zinc-800/80 px-4 py-3 border-b border-zinc-700/50">
                  <div className="flex gap-2">
                    <div className="size-3 rounded-full bg-zinc-600 hover:bg-red-400 transition-colors" />
                    <div className="size-3 rounded-full bg-zinc-600 hover:bg-amber-400 transition-colors" />
                    <div className="size-3 rounded-full bg-zinc-600 hover:bg-green-400 transition-colors" />
                  </div>
                  <div className="flex-1 flex justify-center">
                    <div className="flex items-center gap-2 rounded-lg bg-zinc-900/80 px-4 py-1.5 text-xs text-zinc-500 border border-zinc-700/50">
                      <div className="size-3 rounded-full bg-green-500/50" />
                      app.smartr.io/dashboard
                    </div>
                  </div>
                  <div className="w-16" />
                </div>
                
                {/* Dashboard image */}
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/system-image.png"
                    alt="Smart.R Dashboard Preview"
                    fill
                    className="object-cover object-top"
                    priority
                  />
                  {/* Gradient overlay at bottom */}
                  <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-zinc-900 to-transparent" />
                </div>
              </div>
            </div>
          </div>

          {/* Floating cards */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="absolute left-0 top-1/3 hidden xl:block"
          >
            <div className="glass-card rounded-xl p-4 animate-float">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-lg bg-violet-500/20">
                  <Sparkles className="size-5 text-violet-400" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">AI Screening</p>
                  <p className="text-xs text-zinc-500">247 candidates processed</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="absolute right-0 top-1/2 hidden xl:block"
          >
            <div className="glass-card rounded-xl p-4 animate-float" style={{ animationDelay: "1s" }}>
              <p className="text-3xl font-bold gradient-text">87%</p>
              <p className="text-xs text-zinc-500">Match Rate</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
