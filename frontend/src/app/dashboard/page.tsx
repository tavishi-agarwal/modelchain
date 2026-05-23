"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Activity, Sparkles, TrendingUp, Cpu, Server, ShieldCheck, DollarSign } from "lucide-react"
import { api, DashboardAnalytics, AIModel } from "../../lib/api"
import { GlassCard } from "../../components/GlassCard"
import { Skeleton } from "../../components/ui/Skeleton"
import { Button } from "../../components/ui/Button"
import { useToast } from "../../components/ui/Toast"

export default function DashboardPage() {
  const [analytics, setAnalytics] = React.useState<DashboardAnalytics | null>(null)
  const [models, setModels] = React.useState<AIModel[]>([])
  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)

  const { addToast, ToastComponent } = useToast()

  const loadDashboardData = async () => {
    try {
      setLoading(true)
      setError(null)
      const [analyticsData, modelsData] = await Promise.all([
        api.getAnalytics(),
        api.getModels()
      ])
      setAnalytics(analyticsData)
      setModels(modelsData)
    } catch (err: any) {
      setError(err.message || "Failed to load dashboard statistics.")
      addToast("Failed to sync dashboard telemetry", err.message, "error")
    } finally {
      setLoading(false)
    }
  }

  React.useEffect(() => {
    loadDashboardData()
  }, [])

  // Beautiful SVG sparkline drawer helper
  const renderSparkline = (values: number[], strokeColor: string, fillGradientId: string) => {
    if (values.length === 0) return null

    const width = 140
    const height = 45
    const padding = 2

    const maxVal = Math.max(...values)
    const minVal = Math.min(...values)
    const valRange = maxVal - minVal || 1

    const points = values.map((val, idx) => {
      const x = padding + (idx * (width - padding * 2)) / (values.length - 1)
      // Invert Y axis since SVG (0,0) is top-left
      const y = padding + height - padding * 2 - ((val - minVal) * (height - padding * 2)) / valRange
      return `${x},${y}`
    })

    const pathData = `M ${points.join(" L ")}`
    
    // Closed path for fill gradient
    const fillPathData = `${pathData} L ${width - padding},${height} L ${padding},${height} Z`

    return (
      <svg className="w-[140px] h-[45px] overflow-visible" viewBox={`0 0 ${width} ${height}`}>
        <defs>
          <linearGradient id={fillGradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={strokeColor} stopOpacity="0.25" />
            <stop offset="100%" stopColor={strokeColor} stopOpacity="0" />
          </linearGradient>
        </defs>
        
        {/* Shaded Area fill */}
        <path d={fillPathData} fill={`url(#${fillGradientId})`} stroke="none" />
        
        {/* Main Line path */}
        <path
          d={pathData}
          fill="none"
          stroke={strokeColor}
          strokeWidth="2.0"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        
        {/* Animated glowing endpoint dot */}
        {points.length > 0 && (
          <circle
            cx={points[points.length - 1].split(",")[0]}
            cy={points[points.length - 1].split(",")[1]}
            r="3"
            fill={strokeColor}
            className="animate-pulse"
          />
        )}
      </svg>
    )
  }

  const metricCards = analytics ? [
    {
      title: "Total Inferences",
      value: analytics.total_inferences.value,
      change: analytics.total_inferences.change,
      changeType: analytics.total_inferences.change_type,
      icon: Server,
      sparkline: renderSparkline(analytics.total_inferences.sparkline.values, "#0d9488", "tealGrad"),
      color: "text-teal-400"
    },
    {
      title: "Compute Latency",
      value: analytics.average_latency.value,
      change: analytics.average_latency.change,
      changeType: analytics.average_latency.change_type,
      icon: Cpu,
      sparkline: renderSparkline(analytics.average_latency.sparkline.values, "#6366f1", "indigoGrad"),
      color: "text-indigo-400"
    },
    {
      title: "API Costs Saved",
      value: analytics.api_costs.value,
      change: analytics.api_costs.change,
      changeType: analytics.api_costs.change_type,
      icon: DollarSign,
      sparkline: renderSparkline(analytics.api_costs.sparkline.values, "#a855f7", "purpleGrad"),
      color: "text-purple-400"
    },
    {
      title: "Success Rate",
      value: analytics.success_rate.value,
      change: analytics.success_rate.change,
      changeType: analytics.success_rate.change_type,
      icon: ShieldCheck,
      sparkline: renderSparkline(analytics.success_rate.sparkline.values, "#10b981", "emeraldGrad"),
      color: "text-emerald-400"
    }
  ] : []

  return (
    <div className="w-full">
      {/* Toast Alert element */}
      <ToastComponent />

      {/* Page Header */}
      <div className="mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-zinc-100 mb-2">
            Developer Console
          </h1>
          <p className="text-sm text-zinc-400 max-w-xl leading-relaxed">
            Monitor API compute metrics, network latency telemetry, and manage your hosted AI model nodes.
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={loadDashboardData} className="w-fit">
          Sync Telemetry
        </Button>
      </div>

      {/* Error state */}
      {error && (
        <GlassCard hoverable={false} className="border-red-950 bg-red-950/10 p-6 mb-8 text-center">
          <p className="text-sm font-semibold text-red-400 mb-2">Sync Error</p>
          <p className="text-xs text-zinc-400 mb-4">{error}</p>
          <Button variant="outline" size="sm" onClick={loadDashboardData}>
            Retry Sync
          </Button>
        </GlassCard>
      )}

      {/* 4-Metrics grid layout with Sparkline lines */}
      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[...Array(4)].map((_, idx) => (
            <div key={idx} className="glass-panel rounded-xl p-5 border border-zinc-800/80 bg-zinc-950/20">
              <Skeleton className="h-4 w-24 mb-3" />
              <Skeleton className="h-8 w-16 mb-4" />
              <Skeleton className="h-10 w-full" />
            </div>
          ))}
        </div>
      ) : analytics ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {metricCards.map((card, idx) => (
            <GlassCard key={idx} hoverable={true} className="p-5 bg-zinc-950/30">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider">{card.title}</span>
                <card.icon className={`h-4 w-4 ${card.color}`} />
              </div>
              
              <div className="flex items-baseline justify-between mb-4">
                <span className="text-2xl font-extrabold text-zinc-100 tracking-tight">{card.value}</span>
                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                  card.changeType === "positive" 
                    ? "bg-emerald-950/40 text-emerald-400 border border-emerald-900/30" 
                    : "bg-zinc-900 text-zinc-400"
                }`}>
                  {card.change}
                </span>
              </div>

              {/* Real SVG sparkline plots */}
              <div className="flex justify-end mt-auto pt-2 border-t border-zinc-900">
                {card.sparkline}
              </div>
            </GlassCard>
          ))}
        </div>
      ) : null}

      {/* Model management table card */}
      <h2 className="text-lg font-bold text-zinc-300 mb-5 flex items-center gap-2">
        <Activity className="h-5 w-5 text-teal-400" />
        Hosted Model Registry Nodes
      </h2>

      {loading ? (
        <div className="space-y-4">
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
        </div>
      ) : models.length > 0 ? (
        <GlassCard hoverable={false} className="p-0 overflow-x-auto bg-zinc-950/20">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-900 text-[10px] font-bold text-zinc-500 uppercase tracking-wider bg-zinc-950/50">
                <th className="py-4 px-6">Model Node</th>
                <th className="py-4 px-6">Task Class</th>
                <th className="py-4 px-6">Parameters</th>
                <th className="py-4 px-6">Inferences Runs</th>
                <th className="py-4 px-6">Gauged Rating</th>
                <th className="py-4 px-6 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-900 text-xs">
              {models.map((model) => (
                <tr key={model.id} className="hover:bg-zinc-900/10 transition-colors">
                  <td className="py-4 px-6 font-semibold text-zinc-200">
                    <span className="hover:text-teal-400 transition-colors cursor-pointer">
                      {model.name}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-zinc-400">{model.task}</td>
                  <td className="py-4 px-6 text-zinc-400 font-mono text-[11px]">{model.params_count}</td>
                  <td className="py-4 px-6 text-zinc-400">{model.downloads.toLocaleString()}</td>
                  <td className="py-4 px-6 text-yellow-500/90 font-semibold">{model.rating}</td>
                  <td className="py-4 px-6 text-right">
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-teal-950/40 text-teal-400 border border-teal-900/30">
                      <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-ping" />
                      ACTIVE
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </GlassCard>
      ) : (
        /* Empty management state */
        <GlassCard hoverable={false} className="p-8 text-center border-dashed border-zinc-800 bg-zinc-950/20">
          <p className="text-sm font-semibold text-zinc-300 mb-1">No custom models registered yet</p>
          <p className="text-xs text-zinc-500 mb-4">You haven't uploaded any AI nodes to PostgreSQL.</p>
        </GlassCard>
      )}

    </div>
  )
}
