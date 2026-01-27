import * as React from 'react'
import { createContext, useCallback, useContext, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AlertCircle, AlertTriangle, CheckCircle, Info, X } from 'lucide-react'
import { cn } from '../../lib/utils'

type ToastType = 'success' | 'error' | 'info' | 'warning'

interface Toast {
  id: string
  type: ToastType
  title: string
  description?: string
  duration?: number
}

interface ToastContextValue {
  toasts: Array<Toast>
  addToast: (toast: Omit<Toast, 'id'>) => void
  removeToast: (id: string) => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider')
  }
  return context
}

const toastIcons: Record<ToastType, React.ReactNode> = {
  success: <CheckCircle className="h-5 w-5 text-success" />,
  error: <AlertCircle className="h-5 w-5 text-destructive" />,
  info: <Info className="h-5 w-5 text-primary" />,
  warning: <AlertTriangle className="h-5 w-5 text-warning" />,
}

const toastStyles: Record<ToastType, string> = {
  success: 'border-success/20 bg-success/10',
  error: 'border-destructive/20 bg-destructive/10',
  info: 'border-primary/20 bg-primary/10',
  warning: 'border-warning/20 bg-warning/10',
}

function ToastItem({ toast: toastItem, onRemove }: { toast: Toast; onRemove: () => void }) {
  React.useEffect(() => {
    const duration = toastItem.duration ?? 5000
    const timer = setTimeout(onRemove, duration)
    return () => clearTimeout(timer)
  }, [toastItem.duration, onRemove])

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.95 }}
      className={cn(
        'pointer-events-auto relative flex w-full items-start gap-3 rounded-lg border p-4 shadow-lg',
        'bg-background',
        toastStyles[toastItem.type]
      )}
    >
      <div className="flex-shrink-0">{toastIcons[toastItem.type]}</div>
      <div className="flex-1 space-y-1">
        <p className="text-sm font-semibold text-foreground">{toastItem.title}</p>
        {toastItem.description && (
          <p className="text-sm text-muted-foreground">{toastItem.description}</p>
        )}
      </div>
      <button
        onClick={onRemove}
        className="flex-shrink-0 rounded-md p-1 opacity-70 transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring"
      >
        <X className="h-4 w-4" />
        <span className="sr-only">Close</span>
      </button>
    </motion.div>
  )
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Array<Toast>>([])

  const addToast = useCallback((newToast: Omit<Toast, 'id'>) => {
    const id = Math.random().toString(36).substring(2, 9)
    setToasts((prev) => [...prev, { ...newToast, id }])
  }, [])

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
      {children}
      <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 w-full max-w-sm pointer-events-none">
        <AnimatePresence mode="sync">
          {toasts.map((toastItem) => (
            <ToastItem
              key={toastItem.id}
              toast={toastItem}
              onRemove={() => removeToast(toastItem.id)}
            />
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  )
}

// Helper functions for easy toast creation
export function toast(options: Omit<Toast, 'id'>) {
  // This is a placeholder - in actual usage, you'd call useToast().addToast()
  console.warn('Toast called outside of ToastProvider context')
}
