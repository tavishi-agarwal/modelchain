import * as React from "react"
import { X, CheckCircle, AlertCircle, Info } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  type?: 'success' | 'error' | 'info';
}

interface ToastContainerProps {
  toasts: ToastMessage[];
  onClose: (id: string) => void;
}

export function ToastContainer({ toasts, onClose }: ToastContainerProps) {
  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 w-full max-w-sm">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
            className={`flex w-full items-start gap-3 rounded-lg border p-4 shadow-xl glass-panel ${
              toast.type === "success" 
                ? "border-emerald-950 bg-emerald-950/20" 
                : toast.type === "error" 
                  ? "border-red-950 bg-red-950/20" 
                  : "border-zinc-800 bg-zinc-950/60"
            }`}
          >
            {/* Action Icon */}
            <div className="flex-shrink-0 mt-0.5">
              {toast.type === "success" && <CheckCircle className="h-5 w-5 text-emerald-400" />}
              {toast.type === "error" && <AlertCircle className="h-5 w-5 text-red-400" />}
              {toast.type === "info" && <Info className="h-5 w-5 text-teal-400" />}
            </div>

            {/* Notification content */}
            <div className="flex-grow">
              <h3 className="text-sm font-semibold text-zinc-100">{toast.title}</h3>
              {toast.description && (
                <p className="mt-1 text-xs text-zinc-400 leading-normal">{toast.description}</p>
              )}
            </div>

            {/* Close Button */}
            <button
              onClick={() => onClose(toast.id)}
              className="flex-shrink-0 text-zinc-500 hover:text-zinc-300 rounded p-0.5 hover:bg-zinc-800/50 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}

// Stateful hook to manage toast lists easily in our pages
export function useToast() {
  const [toasts, setToasts] = React.useState<ToastMessage[]>([])

  const addToast = React.useCallback((title: string, description?: string, type: ToastMessage['type'] = 'info') => {
    const id = Math.random().toString(36).substring(2, 9)
    setToasts((prev) => [...prev, { id, title, description, type }])
    
    // Auto-remove toast after 4.5 seconds
    setTimeout(() => {
      removeToast(id)
    }, 4500)
  }, [])

  const removeToast = React.useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  return {
    toasts,
    addToast,
    removeToast,
    ToastComponent: () => <ToastContainer toasts={toasts} onClose={removeToast} />
  }
}
