'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import { LogoMark } from './logo'

export function Splash() {
  const [phase, setPhase] = useState<'show' | 'fade' | 'gone'>('show')

  useEffect(() => {
    const fade = window.setTimeout(() => setPhase('fade'), 850)
    const gone = window.setTimeout(() => setPhase('gone'), 1400)
    return () => {
      window.clearTimeout(fade)
      window.clearTimeout(gone)
    }
  }, [])

  if (phase === 'gone') return null

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none fixed inset-0 z-[100] flex flex-col items-center justify-center gap-4 bg-background transition-opacity duration-500',
        phase === 'fade' && 'opacity-0',
      )}
    >
      <LogoMark className="pop-enter size-16 rounded-[22px]" glyphClassName="size-9" />
      <span className="font-display text-xl font-semibold tracking-tight">Frendo</span>
      <div className="mt-1 h-1 w-24 overflow-hidden rounded-full bg-glass-strong">
        <span className="btn-gradient splash-bar block h-full w-1/2 rounded-full" />
      </div>
    </div>
  )
}
