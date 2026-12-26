'use client'

import { useEffect } from 'react'
import { useFrendo } from '@/lib/frendo-store'

export function ToastHost() {
  const { toast, clearToast } = useFrendo()

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => clearToast(toast.id), 2600)
    return () => window.clearTimeout(timer)
  }, [toast, clearToast])

  if (!toast) return null

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[95] flex justify-center px-5 pb-[calc(env(safe-area-inset-bottom,0px)+6.5rem)]">
      <div
        key={toast.id}
        role="status"
        aria-live="polite"
        className="pop-enter max-w-full rounded-full border border-line-strong bg-foreground px-4 py-2.5 text-center text-[13px] font-medium leading-snug text-background shadow-[0_18px_40px_-12px_rgba(0,0,0,0.8)]"
      >
        {toast.message}
      </div>
    </div>
  )
}
