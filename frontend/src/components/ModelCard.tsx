import * as React from "react"
import Link from "next/link"
import { Star, Download, Cpu, Tag } from "lucide-react"
import { GlassCard } from "./GlassCard"
import { AIModel } from "../lib/api"
import { motion } from "framer-motion"

interface ModelCardProps {
  model: AIModel;
}

export function ModelCard({ model }: ModelCardProps) {
  const categoryGlows = {
    nlp: "teal" as const,
    "computer-vision": "indigo" as const,
    audio: "purple" as const,
  }

  const categoryBadges = {
    nlp: "bg-teal-500/10 text-teal-300 border-teal-500/20",
    "computer-vision": "bg-indigo-500/10 text-indigo-300 border-indigo-500/20",
    audio: "bg-purple-500/10 text-purple-300 border-purple-500/20",
    default: "bg-zinc-800/60 text-zinc-300 border-zinc-700/80"
  }

  const badgeClass = categoryBadges[model.category as keyof typeof categoryBadges] || categoryBadges.default
  const glow = categoryGlows[model.category as keyof typeof categoryGlows] || "none"

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Link href={`/model/${model.id}`} className="block h-full cursor-pointer">
        <GlassCard glowColor={glow} className="h-full flex flex-col justify-between group">
          
          {/* Header Metadata */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${badgeClass}`}>
                {model.category.toUpperCase()}
              </span>
              <div className="flex items-center gap-1 text-[11px] text-zinc-500">
                <Cpu className="h-3 w-3 text-zinc-400" />
                <span>{model.params_count}</span>
              </div>
            </div>

            <h3 className="text-base font-bold text-zinc-100 mb-1.5 group-hover:text-teal-400 transition-colors">
              {model.name}
            </h3>
            
            <p className="text-xs text-zinc-400 leading-relaxed mb-4 line-clamp-2">
              {model.description}
            </p>
          </div>

          {/* Footer Statistics */}
          <div className="flex items-center justify-between border-t border-zinc-800/80 pt-3 mt-auto text-xs text-zinc-500">
            <div className="flex items-center gap-1.5">
              <Tag className="h-3.5 w-3.5 text-zinc-600" />
              <span className="text-[11px] font-medium text-zinc-400">{model.task}</span>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 text-yellow-500/90">
                <Star className="h-3 w-3 fill-yellow-500/30" />
                <span className="font-semibold text-[11px] text-zinc-300">{model.rating}</span>
              </div>
              
              <div className="flex items-center gap-1">
                <Download className="h-3 w-3 text-zinc-600" />
                <span className="text-[11px] text-zinc-400">{model.downloads.toLocaleString()}</span>
              </div>
            </div>
          </div>

        </GlassCard>
      </Link>
    </motion.div>
  )
}
