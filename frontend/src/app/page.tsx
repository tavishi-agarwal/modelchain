"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Cpu, Zap, Eye, Code, ArrowRight } from "lucide-react"
import { Button } from "../components/ui/Button"
import { GlassCard } from "../components/GlassCard"

export default function LandingPage() {
  const stats = [
    { label: "Total Inferences", value: "14,820+", description: "Logged in PostgreSQL" },
    { label: "Avg Latency", value: "18.2ms", description: "CPU-based forward pass" },
    { label: "Success Rate", value: "99.8%", description: "Fully monitored" },
    { label: "Seeded Registry", value: "3 Core Models", description: "PyTorch & CNNs" }
  ]

  const features = [
    {
      title: "Real PyTorch Engine",
      description: "Run live forward pass predictions on CPU tensors inside our FastAPI micro-service. No simulated JSON files.",
      icon: Cpu,
      color: "text-teal-400"
    },
    {
      title: "Low Latency Playground",
      description: "Evaluate model performance immediately in a mock JSON terminal with live performance telemetry logs.",
      icon: Zap,
      color: "text-indigo-400"
    },
    {
      title: "Developer Aesthetics",
      description: "Designed with backdrop-blur filters, Obsidian dark themes, and glowing borders inspired by Linear and Stripe.",
      icon: Code,
      color: "text-purple-400"
    }
  ]

  return (
    <div className="relative min-h-[85vh] flex flex-col justify-center overflow-hidden">
      
      {/* Decorative Neon Mesh Blobs */}
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-teal-500/10 rounded-full blur-[120px] animate-glow-pulse -z-10" />
      <div className="absolute top-2/3 right-1/4 translate-x-1/2 translate-y-1/2 w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[140px] animate-glow-pulse -z-10" />

      {/* Hero Section */}
      <div className="text-center max-w-3xl mx-auto mb-16 pt-8 md:pt-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-zinc-800 bg-zinc-950/60 backdrop-blur-md text-xs font-semibold text-teal-400 mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
          ModelChain MVP is Live
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-6 leading-[1.1]"
        >
          The Developer-First <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-teal-400 via-cyan-400 to-indigo-400 bg-clip-text text-transparent">
            AI Model Marketplace
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-2xl mx-auto mb-8"
        >
          Browse, host, and test real-time PyTorch model inferences. Pre-built with modular Docker containers, NextAuth session validation, and a beautiful Linear-style dashboard.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link href="/marketplace">
            <Button size="lg" className="gap-2 group">
              Explore Marketplace
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
          
          <Link href="/dashboard">
            <Button variant="outline" size="lg">
              View Developer Dashboard
            </Button>
          </Link>
        </motion.div>
      </div>

      {/* Statistics Block */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-20 max-w-5xl mx-auto w-full"
      >
        {stats.map((stat, idx) => (
          <GlassCard key={idx} hoverable={false} className="text-center p-6 bg-zinc-950/30">
            <p className="text-3xl font-extrabold bg-gradient-to-br from-zinc-100 to-zinc-400 bg-clip-text text-transparent mb-1">
              {stat.value}
            </p>
            <p className="text-xs font-semibold text-teal-400 mb-1">{stat.label}</p>
            <p className="text-[10px] text-zinc-500">{stat.description}</p>
          </GlassCard>
        ))}
      </motion.div>

      {/* Key Features Block */}
      <div className="max-w-5xl mx-auto w-full mb-12">
        <h2 className="text-2xl font-bold text-zinc-200 text-center mb-10">
          Engineered for Visual Excellence and Reliability
        </h2>
        
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feat, idx) => (
            <GlassCard key={idx} hoverable={true} className="p-6 bg-zinc-950/40">
              <div className="p-2.5 w-fit rounded-lg bg-zinc-900 border border-zinc-800/80 mb-4">
                <feat.icon className={`h-6 w-6 ${feat.color}`} />
              </div>
              <h3 className="text-base font-bold text-zinc-200 mb-2">{feat.title}</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">{feat.description}</p>
            </GlassCard>
          ))}
        </div>
      </div>

    </div>
  )
}
