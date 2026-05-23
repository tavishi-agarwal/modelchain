"use client"

import * as React from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { ArrowLeft, Cpu, Star, Download, Play, Terminal as TermIcon, FileText, Code } from "lucide-react"
import { api, AIModel, InferenceResponse } from "../../../lib/api"
import { Button } from "../../../components/ui/Button"
import { Input } from "../../../components/ui/Input"
import { GlassCard } from "../../../components/GlassCard"
import { Skeleton } from "../../../components/ui/Skeleton"
import { useToast } from "../../../components/ui/Toast"

export default function ModelDetailPage() {
  const params = useParams()
  const modelId = params.id as string
  
  const [model, setModel] = React.useState<AIModel | null>(null)
  const [loading, setLoading] = React.useState(true)
  const [prompt, setPrompt] = React.useState("")
  const [inferenceLoading, setInferenceLoading] = React.useState(false)
  const [inferenceResult, setInferenceResult] = React.useState<InferenceResponse | null>(null)
  const [activeTab, setActiveTab] = React.useState<'playground' | 'readme' | 'code'>('playground')
  const [codeTab, setCodeTab] = React.useState<'curl' | 'python' | 'js'>('curl')
  
  const { addToast, ToastComponent } = useToast()

  const loadModelDetails = async () => {
    try {
      setLoading(true)
      const data = await api.getModel(modelId)
      setModel(data)
      
      // Seed default placeholder prompts depending on the active model slug
      if (data.slug === "modelchain-sentiment-classifier") {
        setPrompt("I love the responsive design and visual polish of ModelChain!")
      } else if (data.slug === "distilroberta-toxicity-detector") {
        setPrompt("This database script is absolutely terrible and filled with errors!")
      } else {
        setPrompt("Sample evaluation input...")
      }
    } catch (err: any) {
      addToast("Failed to load model details", err.message || "Model could not be found.", "error")
    } finally {
      setLoading(false)
    }
  }

  React.useEffect(() => {
    if (modelId) {
      loadModelDetails()
    }
  }, [modelId])

  const handleInference = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!prompt.trim() || !model) return

    try {
      setInferenceLoading(true)
      setInferenceResult(null)
      const res = await api.runInference(model.id, prompt)
      setInferenceResult(res)
      addToast("Inference Completed", `Executed in ${res.latency_ms}ms`, "success")
    } catch (err: any) {
      addToast("Inference Failed", err.message || "Execution exception occurred.", "error")
    } finally {
      setInferenceLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="w-full">
        <Skeleton className="h-6 w-24 mb-6" />
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Skeleton className="h-10 w-2/3" />
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-96 w-full" />
          </div>
          <div className="space-y-6">
            <Skeleton className="h-48 w-full" />
            <Skeleton className="h-64 w-full" />
          </div>
        </div>
      </div>
    )
  }

  if (!model) {
    return (
      <div className="text-center py-16">
        <h2 className="text-xl font-bold text-zinc-300">Model not found</h2>
        <p className="text-xs text-zinc-500 mb-6 mt-2">The model registry entry could not be found in PostgreSQL.</p>
        <Link href="/marketplace">
          <Button variant="outline" size="sm">Back to Marketplace</Button>
        </Link>
      </div>
    )
  }

  // Pre-configured code snippet values for copying
  const curlCode = `curl -X POST "http://localhost:8000/api/inference/${model.id}" \\
     -H "Content-Type: application/json" \\
     -d '{"input_text": "${prompt || 'Input prompt text here'}"}'`

  const pythonCode = `import requests

url = "http://localhost:8000/api/inference/${model.id}"
payload = {"input_text": "${prompt || 'Input prompt text here'}"}
response = requests.post(url, json=payload)

print(response.json())`

  const jsCode = `fetch("http://localhost:8000/api/inference/${model.id}", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ input_text: "${prompt || 'Input prompt text here'}" })
})
.then(res => res.json())
.then(data => console.log(data));`

  return (
    <div className="w-full">
      {/* Toast Alert element */}
      <ToastComponent />

      {/* Back navigation */}
      <Link href="/marketplace" className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-400 hover:text-zinc-200 transition-colors mb-6 group">
        <ArrowLeft className="h-4 w-4 group-hover:-translate-x-0.5 transition-transform" />
        Back to Marketplace
      </Link>

      {/* Model Title Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider border bg-teal-500/10 text-teal-300 border-teal-500/20 uppercase">
              {model.category}
            </span>
            <span className="text-xs text-zinc-500">•</span>
            <span className="text-xs text-zinc-400 font-medium">{model.task}</span>
          </div>
          <h1 className="text-3xl font-extrabold text-zinc-100">{model.name}</h1>
        </div>

        {/* Model Metrics */}
        <div className="flex items-center gap-4 text-xs font-semibold text-zinc-400 bg-zinc-950/40 border border-zinc-800 p-3 rounded-xl backdrop-blur-md">
          <div className="flex items-center gap-1.5 border-r border-zinc-800 pr-4">
            <Cpu className="h-4 w-4 text-zinc-500" />
            <div>
              <p className="text-[10px] text-zinc-500 font-medium">PARAMETERS</p>
              <p className="text-zinc-300">{model.params_count}</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 border-r border-zinc-800 pr-4">
            <Star className="h-4 w-4 text-yellow-500 fill-yellow-500/10" />
            <div>
              <p className="text-[10px] text-zinc-500 font-medium">RATING</p>
              <p className="text-zinc-300">{model.rating} / 5.0</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <Download className="h-4 w-4 text-zinc-500" />
            <div>
              <p className="text-[10px] text-zinc-500 font-medium">INFERENCES</p>
              <p className="text-zinc-300">{model.downloads.toLocaleString()}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Responsive Page Layout Split */}
      <div className="grid lg:grid-cols-3 gap-8">
        
        {/* Left Side: Markdown Documentation */}
        <div className="lg:col-span-2">
          <GlassCard hoverable={false} className="p-6 h-full min-h-[50vh] bg-zinc-950/30">
            <div className="flex items-center gap-2 mb-6 border-b border-zinc-900 pb-3">
              <FileText className="h-4 w-4 text-teal-400" />
              <h2 className="text-sm font-bold text-zinc-300 uppercase tracking-wider">Model Card</h2>
            </div>
            
            {/* Markdown Body renderer */}
            <div className="prose prose-invert prose-sm max-w-none text-zinc-300 leading-relaxed space-y-4">
              {model.markdown_readme ? (
                // Parse simple headers and bold marks for clean presentation
                model.markdown_readme.split("\n").map((line, idx) => {
                  if (line.startsWith("# ")) {
                    return <h1 key={idx} className="text-xl font-bold text-zinc-100 mt-6 mb-3">{line.replace("# ", "")}</h1>
                  }
                  if (line.startsWith("## ")) {
                    return <h2 key={idx} className="text-base font-bold text-zinc-200 mt-5 mb-2.5">{line.replace("## ", "")}</h2>
                  }
                  if (line.startsWith("* **")) {
                    const match = line.match(/\* \*\*(.*?)\*\* (.*)/)
                    if (match) {
                      return (
                        <p key={idx} className="text-xs text-zinc-400">
                          <strong className="text-zinc-300">{match[1]}</strong> {match[2]}
                        </p>
                      )
                    }
                  }
                  if (line.startsWith("```")) {
                    return null // skip code boundaries or render them simply
                  }
                  return <p key={idx} className="text-xs text-zinc-400">{line}</p>
                })
              ) : (
                <p className="text-xs text-zinc-500 italic">No model documentation card loaded.</p>
              )}
            </div>
          </GlassCard>
        </div>

        {/* Right Side: Interactive Inference Playground & Code Snippets */}
        <div className="space-y-6">
          
          {/* Playground Widget Card */}
          <GlassCard glowColor="teal" hoverable={false} className="p-6 bg-zinc-950/40 relative">
            <div className="flex items-center gap-2 mb-4 border-b border-zinc-900 pb-3">
              <Play className="h-4 w-4 text-teal-400" />
              <h2 className="text-sm font-bold text-zinc-300 uppercase tracking-wider">Inference Playground</h2>
            </div>

            <form onSubmit={handleInference} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-2">Input Prompt Text</label>
                <Input
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Enter a review or sentence to classify..."
                  required
                />
              </div>

              <Button type="submit" isLoading={inferenceLoading} className="w-full font-semibold">
                Run Inference Pass
              </Button>
            </form>

            {/* Glowing Terminal results console */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-[10px] font-bold text-zinc-500 uppercase mb-2">
                <span>Output Console</span>
                {inferenceResult && (
                  <span className="text-teal-400 font-semibold text-[9px] bg-teal-950/40 px-2 py-0.5 rounded border border-teal-900/30">
                    {inferenceResult.latency_ms}ms latency
                  </span>
                )}
              </div>

              <div className="bg-zinc-950 border border-zinc-900 rounded-lg p-4 font-mono text-xs overflow-x-auto min-h-[140px] flex flex-col justify-center">
                {inferenceLoading ? (
                  <div className="space-y-2">
                    <div className="flex gap-1 text-[10px] text-zinc-500 animate-pulse">
                      <span>&gt;</span> Running PyTorch CPU embedding layers...
                    </div>
                    <Skeleton className="h-3 w-1/3" />
                    <Skeleton className="h-3 w-2/3" />
                  </div>
                ) : inferenceResult ? (
                  <pre className="text-zinc-300 leading-normal">
                    <span className="text-zinc-600">{`{`}</span><br />
                    <span className="text-teal-400">{`  "label"`}</span>: <span className="text-purple-400">"{inferenceResult.label}"</span>,<br />
                    <span className="text-teal-400">{`  "score"`}</span>: <span className="text-yellow-500">{inferenceResult.score}</span>,<br />
                    <span className="text-teal-400">{`  "latency"`}</span>: <span className="text-indigo-400">"{inferenceResult.latency_ms}ms"</span><br />
                    <span className="text-zinc-600">{`}`}</span>
                  </pre>
                ) : (
                  <div className="text-center text-zinc-600 text-[11px] py-4">
                    <TermIcon className="h-5 w-5 mx-auto mb-2 text-zinc-800" />
                    Console idle. Click Run to execute.
                  </div>
                )}
              </div>
            </div>
          </GlassCard>

          {/* Copier Code Snippets Tabs Card */}
          <GlassCard hoverable={false} className="p-5 bg-zinc-950/20">
            <div className="flex items-center gap-2 mb-4 pb-2 border-b border-zinc-900">
              <Code className="h-4 w-4 text-zinc-400" />
              <h2 className="text-xs font-bold text-zinc-300 uppercase tracking-wider">Integrations Code</h2>
            </div>

            {/* Code category selectors */}
            <div className="flex gap-1 mb-3 border-b border-zinc-900 pb-2">
              {(['curl', 'python', 'js'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setCodeTab(tab)}
                  className={`px-2.5 py-1 rounded text-[10px] font-bold uppercase transition-colors cursor-pointer ${
                    codeTab === tab 
                      ? "bg-zinc-900 text-teal-400 border border-zinc-800/80" 
                      : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Code output blocks */}
            <pre className="bg-zinc-950 p-3 rounded-lg border border-zinc-900/80 font-mono text-[10px] text-zinc-400 overflow-x-auto leading-relaxed select-all">
              {codeTab === 'curl' && curlCode}
              {codeTab === 'python' && pythonCode}
              {codeTab === 'js' && jsCode}
            </pre>
          </GlassCard>

        </div>
      </div>
    </div>
  )
}
