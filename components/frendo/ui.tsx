'use client'

import { useEffect, type ReactNode } from 'react'
import { X } from 'lucide-react'
import { actionStyles } from '@/lib/action-styles'
import { cn } from '@/lib/utils'

export function Waveform({
  active = true,
  bars = 20,
  className,
  barClassName,
}: {
  active?: boolean
  bars?: number
  className?: string
  barClassName?: string
}) {
  const heights = [38, 64, 46, 82, 56, 72, 42, 90, 60, 48, 76, 52, 86, 44, 68, 58, 80, 40, 60, 70]
  return (
    <div aria-hidden="true" className={cn('flex items-center justify-center gap-[3px]', className)}>
      {Array.from({ length: bars }).map((_, index) => (
        <span
          key={index}
          className={cn(
            'wave-bar w-[3px] rounded-full bg-foreground/80',
            !active && 'opacity-40',
            barClassName,
          )}
          style={{
            height: `${heights[index % heights.length]}%`,
            animationDelay: `${(index % 7) * 0.11}s`,
            animationDuration: `${1 + (index % 5) * 0.14}s`,
          }}
        />
      ))}
    </div>
  )
}

export function TypingDots({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cn('inline-flex items-center gap-1', className)}>
      {[0, 1, 2].map((index) => (
        <span
          key={index}
          className="typing-dot size-1.5 rounded-full bg-muted-foreground"
          style={{ animationDelay: `${index * 0.18}s` }}
        />
      ))}
    </span>
  )
}

export function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean
  onChange: (value: boolean) => void
  label: string
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        'relative h-7 w-12 shrink-0 rounded-full border transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        checked ? 'border-primary/50 bg-primary' : 'border-line-strong bg-glass-strong',
      )}
    >
      <span
        className={cn(
          'absolute top-1/2 size-5 -translate-y-1/2 rounded-full bg-foreground shadow-sm transition-[left] duration-200',
          checked ? 'left-[25px]' : 'left-[3px]',
        )}
      />
    </button>
  )
}

export function BottomSheet({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
}) {
  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="absolute inset-0 z-[75] flex items-end" role="dialog" aria-modal="true" aria-label={title}>
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="fade-in absolute inset-0 bg-background/70 backdrop-blur-sm"
      />
      <div className="sheet-enter sheet-safe relative max-h-[88%] w-full overflow-y-auto rounded-t-[28px] border-t border-line-strong bg-card px-5 pt-3 shadow-[0_-30px_80px_-20px_rgba(0,0,0,0.9)] no-scrollbar">
        <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-line-strong" />
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 className="font-display text-lg font-semibold tracking-tight text-balance">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className={actionStyles({ variant: 'glass', size: 'iconSm' })}
          >
            <X className="size-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

export function SectionLabel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        'text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground',
        className,
      )}
    >
      {children}
    </p>
  )
}

export function OnlineDot({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn('block size-2.5 rounded-full bg-online ring-2 ring-background', className)}
    />
  )
}
