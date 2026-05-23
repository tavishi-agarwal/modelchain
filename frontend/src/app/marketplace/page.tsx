"use client"

import * as React from "react"
import { Search, SlidersHorizontal, Cpu, HelpCircle } from "lucide-react"
import { motion } from "framer-motion"
import { api, AIModel } from "../../lib/api"
import { ModelCard } from "../../components/ModelCard"
import { Input } from "../../components/ui/Input"
import { Skeleton } from "../../components/ui/Skeleton"
import { GlassCard } from "../../components/GlassCard"
import { Button } from "../../components/ui/Button"

export default function MarketplacePage() {
  const [models, setModels] = React.useState<AIModel[]>([])
  const [loading, setLoading] = React.useState(true)
  const [searchQuery, setSearchQuery] = React.useState("")
  const [activeCategory, setActiveCategory] = React.useState("all")
  const [error, setError] = React.useState<string | null>(null)

  const categories = [
    { id: "all", name: "All Categories" },
    { id: "nlp", name: "NLP" },
    { id: "computer-vision", name: "Computer Vision" },
    { id: "audio", name: "Audio" },
  ]

  // Load models from API
  const loadModels = async (category: string, search: string) => {
    try {
      setLoading(true)
      setError(null)
      const data = await api.getModels(category === "all" ? undefined : category, search || undefined)
      setModels(data)
    } catch (err: any) {
      setError(err.message || "Failed to load models.")
    } finally {
      setLoading(false)
    }
  }

  // Debounced/Triggered search execution
  React.useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      loadModels(activeCategory, searchQuery)
    }, 300)

    return () => clearTimeout(delayDebounceFn)
  }, [activeCategory, searchQuery])

  const handleReset = () => {
    setSearchQuery("")
    setActiveCategory("all")
  }

  return (
    <div className="w-full">
      {/* Page Header */}
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold tracking-tight text-zinc-100 mb-2">
          Model Registry
        </h1>
        <p className="text-sm text-zinc-400 max-w-xl leading-relaxed">
          Discover and evaluate pre-trained base models. Run live tensor predictions immediately on our hosted CPU sandbox.
        </p>
      </div>

      {/* Filter and Search Layout bar */}
      <div className="flex flex-col md:flex-row items-center gap-4 mb-8">
        
        {/* Search input field */}
        <div className="relative w-full md:flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search models by name or description..."
            className="pl-10"
          />
        </div>

        {/* Category Tabs list */}
        <div className="flex items-center gap-1.5 p-1 rounded-lg border border-zinc-800 bg-zinc-950/40 backdrop-blur-md w-full md:w-auto overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap cursor-pointer transition-all duration-200 ${
                activeCategory === cat.id
                  ? "bg-zinc-800 text-teal-400 border border-zinc-700/60 shadow"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Database Error State panel */}
      {error && (
        <GlassCard hoverable={false} className="border-red-950 bg-red-950/10 p-6 mb-8 text-center">
          <p className="text-sm font-semibold text-red-400 mb-2">Service Error</p>
          <p className="text-xs text-zinc-400 mb-4">{error}</p>
          <Button variant="outline" size="sm" onClick={() => loadModels(activeCategory, searchQuery)}>
            Retry Loading
          </Button>
        </GlassCard>
      )}

      {/* Marketplace Grid List */}
      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, idx) => (
            <div key={idx} className="glass-panel rounded-xl p-5 border border-zinc-800/80 bg-zinc-950/20">
              <div className="flex justify-between items-center mb-4">
                <Skeleton className="h-5 w-20" />
                <Skeleton className="h-4 w-12" />
              </div>
              <Skeleton className="h-6 w-3/4 mb-3" />
              <Skeleton className="h-4 w-full mb-1" />
              <Skeleton className="h-4 w-5/6 mb-5" />
              <div className="flex justify-between items-center pt-3 border-t border-zinc-900">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-16" />
              </div>
            </div>
          ))}
        </div>
      ) : models.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {models.map((model) => (
            <ModelCard key={model.id} model={model} />
          ))}
        </div>
      ) : (
        /* Empty State */
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full flex justify-center py-16"
        >
          <GlassCard hoverable={false} className="max-w-md text-center p-8 bg-zinc-950/20 border-dashed border-zinc-800">
            <div className="mx-auto w-12 h-12 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-4">
              <SlidersHorizontal className="h-6 w-6 text-zinc-500" />
            </div>
            <h3 className="text-base font-bold text-zinc-200 mb-2">No models found</h3>
            <p className="text-xs text-zinc-400 leading-relaxed mb-6">
              We couldn't find any models matching "{searchQuery}" in category "{categories.find(c => c.id === activeCategory)?.name}". Try adjusting your filters.
            </p>
            <Button variant="outline" size="sm" onClick={handleReset}>
              Reset Filters
            </Button>
          </GlassCard>
        </motion.div>
      )}
    </div>
  )
}
