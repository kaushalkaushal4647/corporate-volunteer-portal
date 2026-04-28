import { useCallback, useMemo, useState } from 'react'
import { CheckCircle2, Info, TriangleAlert, X } from 'lucide-react'
import { ToastContext } from '../context/toastContext.js'

function toastIcon(type) {
  switch (type) {
    case 'success':
      return <CheckCircle2 className="h-5 w-5 text-mint-600" />
    case 'warning':
      return <TriangleAlert className="h-5 w-5 text-amber-600" />
    default:
      return <Info className="h-5 w-5 text-brand-600" />
  }
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const dismiss = useCallback((id) => {
    setToasts((current) => current.filter((t) => t.id !== id))
  }, [])

  const showToast = useCallback(({ title, message, type = 'info', durationMs = 2200 }) => {
    const id = crypto?.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random())
    const toast = { id, title, message, type }
    setToasts((current) => [toast, ...current].slice(0, 3))
    window.setTimeout(() => dismiss(id), durationMs)
  }, [dismiss])

  const value = useMemo(() => ({ showToast }), [showToast])

  return (
    <ToastContext.Provider value={value}>
      {children}

      <div className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4">
        <div className="flex w-full max-w-md flex-col gap-2">
          {toasts.map((t) => (
            <div
              key={t.id}
              className="pointer-events-auto card animate-fade-up overflow-hidden"
              role="status"
              aria-live="polite"
            >
              <div className="flex items-start gap-3 p-4">
                <div className="mt-0.5">{toastIcon(t.type)}</div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-slate-900">{t.title}</p>
                  {t.message ? (
                    <p className="mt-0.5 line-clamp-2 text-sm text-slate-600">{t.message}</p>
                  ) : null}
                </div>
                <button
                  type="button"
                  className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-50 hover:text-slate-600"
                  onClick={() => dismiss(t.id)}
                  aria-label="Dismiss notification"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </ToastContext.Provider>
  )
}

