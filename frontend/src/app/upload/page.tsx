"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Upload, Info, Check, ArrowRight, ArrowLeft } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { api } from "../../lib/api"
import { Button } from "../../components/ui/Button"
import { Input } from "../../components/ui/Input"
import { GlassCard } from "../../components/GlassCard"
import { useToast } from "../../components/ui/Toast"

export default function UploadPage() {
  const router = useRouter()
  const { addToast, ToastComponent } = useToast()

  const [step, setStep] = React.useState(1)
  const [loading, setLoading] = React.useState(false)

  // Form Fields State
  const [name, setName] = React.useState("")
  const [description, setDescription] = React.useState("")
  const [category, setCategory] = React.useState("nlp")
  const [task, setTask] = React.useState("Sentiment Analysis")
  const [paramsCount, setParamsCount] = React.useState("125M")
  const [readme, setReadme] = React.useState("")

  const tasksByCategory = {
    nlp: ["Sentiment Analysis", "Toxicity Classification", "Text Generation", "Translation"],
    "computer-vision": ["Image Classification", "Object Detection", "Segmentation"],
    audio: ["Speech to Text", "Text to Speech", "Audio Classification"]
  }

  // Update default task when category changes
  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const cat = e.target.value as keyof typeof tasksByCategory
    setCategory(cat)
    setTask(tasksByCategory[cat][0])
  }

  const nextStep = () => {
    if (step === 1 && (!name.trim() || !description.trim())) {
      addToast("Required Fields Missing", "Please input model name and description.", "info")
      return
    }
    setStep((s) => s + 1)
  }
  
  const prevStep = () => setStep((s) => s - 1)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      setLoading(true)
      
      // Auto-generate readme structure if left blank
      const generatedReadme = readme.trim() || `# ${name}\n\n${description}\n\n## Model Details\n* **Task:** ${task}\n* **Category:** ${category}\n* **Parameters:** ${paramsCount}\n* **License:** MIT`

      await api.createModel({
        name,
        description,
        category,
        task,
        params_count: paramsCount,
        markdown_readme: generatedReadme
      })

      addToast("Upload Successful", `"${name}" registered in registry.`, "success")
      
      // Redirect back to marketplace
      setTimeout(() => {
        router.push("/marketplace")
      }, 1500)

    } catch (err: any) {
      addToast("Upload Failed", err.message || "Could not register model.", "error")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto w-full">
      {/* Toast Alert element */}
      <ToastComponent />

      {/* Page Header */}
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold tracking-tight text-zinc-100 mb-2">
          Register AI Model
        </h1>
        <p className="text-sm text-zinc-400 leading-relaxed">
          Upload model weights (simulated weights) and register model card parameters in the registry.
        </p>
      </div>

      {/* Steps Visual bar */}
      <div className="flex items-center justify-between mb-8 px-4">
        {[1, 2, 3].map((s) => (
          <React.Fragment key={s}>
            <div className="flex items-center gap-2">
              <div className={`h-7 w-7 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                step >= s 
                  ? "bg-teal-700 text-zinc-100 shadow-md shadow-teal-900/20" 
                  : "bg-zinc-900 text-zinc-500 border border-zinc-800"
              }`}>
                {step > s ? <Check className="h-4 w-4 text-zinc-100" /> : s}
              </div>
              <span className={`text-xs font-semibold ${step === s ? "text-zinc-200" : "text-zinc-500"}`}>
                {s === 1 && "Metadata"}
                {s === 2 && "Parameters"}
                {s === 3 && "Model Card"}
              </span>
            </div>
            {s < 3 && <div className={`flex-1 h-0.5 mx-4 transition-all duration-500 ${step > s ? "bg-teal-800" : "bg-zinc-900"}`} />}
          </React.Fragment>
        ))}
      </div>

      {/* Multistep Form Panel */}
      <GlassCard hoverable={false} className="p-6 bg-zinc-950/30">
        <form onSubmit={handleSubmit} className="space-y-6">
          <AnimatePresence mode="wait">
            
            {/* Step 1: Base Metadata */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-2">Model Name</label>
                  <Input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. GPT-Mini Hashed Text generation"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-2">Short Description</label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Summarize your model's target task, inputs, and outputs..."
                    rows={4}
                    className="flex w-full rounded-lg border border-zinc-800 bg-zinc-950/40 px-3 py-2 text-sm text-white placeholder-zinc-500 transition-all duration-200 focus:border-zinc-700 focus:outline-none focus:ring-1 focus:ring-zinc-700"
                    required
                  />
                </div>
              </motion.div>
            )}

            {/* Step 2: Categorisation & parameters */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-2">Model Category</label>
                    <select
                      value={category}
                      onChange={handleCategoryChange}
                      className="flex w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-300 focus:border-zinc-700 focus:outline-none"
                    >
                      <option value="nlp">NLP (Natural Language)</option>
                      <option value="computer-vision">Computer Vision</option>
                      <option value="audio">Audio Processing</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-2">Inference Task</label>
                    <select
                      value={task}
                      onChange={(e) => setTask(e.target.value)}
                      className="flex w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-300 focus:border-zinc-700 focus:outline-none"
                    >
                      {tasksByCategory[category as keyof typeof tasksByCategory].map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-2">Parameter Size</label>
                  <Input
                    value={paramsCount}
                    onChange={(e) => setParamsCount(e.target.value)}
                    placeholder="e.g. 125M, 2.7B, 7B"
                  />
                  <div className="flex gap-2 items-center text-[10px] text-zinc-500 mt-2 px-1">
                    <Info className="h-3.5 w-3.5" />
                    <span>Weight uploads are simulated inside our sandboxed local registry volumes.</span>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 3: Markdown Readme editor */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-2">Model Card README (Markdown)</label>
                  <textarea
                    value={readme}
                    onChange={(e) => setReadme(e.target.value)}
                    placeholder={`# Model Title\n\nProvide deep documentation, training details, input/output tensors, and performance characteristics in markdown format...`}
                    rows={10}
                    className="flex w-full rounded-lg border border-zinc-800 bg-zinc-950/40 px-3 py-2 text-sm text-white placeholder-zinc-500 font-mono transition-all duration-200 focus:border-zinc-700 focus:outline-none focus:ring-1 focus:ring-zinc-700"
                  />
                </div>
              </motion.div>
            )}

          </AnimatePresence>

          {/* Form Actions footer */}
          <div className="flex justify-between border-t border-zinc-900 pt-5 mt-6">
            {step > 1 ? (
              <Button type="button" variant="outline" onClick={prevStep} className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Previous Step
              </Button>
            ) : (
              <div />
            )}

            {step < 3 ? (
              <Button type="button" onClick={nextStep} className="gap-2">
                Next Step
                <ArrowRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button type="submit" isLoading={loading} className="gap-2">
                Publish AI Model
                <Upload className="h-4 w-4" />
              </Button>
            )}
          </div>

        </form>
      </GlassCard>
    </div>
  )
}
