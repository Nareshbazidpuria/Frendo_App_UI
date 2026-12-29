'use client'

import { useRef, type ClipboardEvent, type KeyboardEvent } from 'react'
import { cn } from '@/lib/utils'

type OtpInputProps = {
  value: string[]
  onChange: (next: string[]) => void
  invalid?: boolean
  disabled?: boolean
  describedBy?: string
}

export function OtpInput({
  value,
  onChange,
  invalid = false,
  disabled = false,
  describedBy,
}: OtpInputProps) {
  const length = value.length
  const inputsRef = useRef<Array<HTMLInputElement | null>>([])

  function focusAt(index: number) {
    const target = inputsRef.current[Math.max(0, Math.min(index, length - 1))]
    target?.focus()
    target?.select()
  }

  function distribute(startIndex: number, incoming: string) {
    const digits = incoming.replace(/\D/g, '')
    if (!digits) return
    const next = [...value]
    for (let offset = 0; offset < digits.length && startIndex + offset < length; offset += 1) {
      next[startIndex + offset] = digits[offset]
    }
    onChange(next)
    focusAt(startIndex + digits.length)
  }

  function handleInput(index: number, raw: string) {
    const existing = value[index] ?? ''
    const digits = raw.replace(/\D/g, '')
    if (!digits) {
      const next = [...value]
      next[index] = ''
      onChange(next)
      return
    }
    const incoming =
      existing && digits.length > 1 && digits.startsWith(existing) ? digits.slice(1) : digits
    distribute(index, incoming)
  }

  function handleKeyDown(index: number, event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Backspace') {
      event.preventDefault()
      const next = [...value]
      if (next[index]) {
        next[index] = ''
        onChange(next)
        focusAt(index)
      } else if (index > 0) {
        next[index - 1] = ''
        onChange(next)
        focusAt(index - 1)
      }
      return
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      focusAt(index - 1)
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      focusAt(index + 1)
    }
  }

  function handlePaste(index: number, event: ClipboardEvent<HTMLInputElement>) {
    event.preventDefault()
    const text = event.clipboardData.getData('text')
    const isFullCode = text.replace(/\D/g, '').length >= length
    distribute(isFullCode ? 0 : index, text)
  }

  return (
    <div
      role="group"
      aria-label={`${length}-digit verification code`}
      className="grid gap-2"
      style={{ gridTemplateColumns: `repeat(${length}, minmax(0, 1fr))` }}
    >
      {value.map((digit, index) => (
        <input
          key={index}
          ref={(node) => {
            inputsRef.current[index] = node
          }}
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          autoComplete={index === 0 ? 'one-time-code' : 'off'}
          autoFocus={index === 0}
          maxLength={length}
          disabled={disabled}
          value={digit}
          onChange={(event) => handleInput(index, event.target.value)}
          onKeyDown={(event) => handleKeyDown(index, event)}
          onPaste={(event) => handlePaste(index, event)}
          onFocus={(event) => event.target.select()}
          aria-label={`Digit ${index + 1} of ${length}`}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          className={cn(
            'h-14 w-full min-w-0 rounded-2xl border bg-surface/80 text-center font-display text-[22px] font-semibold text-foreground outline-none transition-colors disabled:opacity-50',
            invalid
              ? 'border-destructive/60 focus:border-destructive focus:ring-2 focus:ring-destructive/20'
              : 'border-line focus:border-primary/60 focus:ring-2 focus:ring-primary/20',
          )}
        />
      ))}
    </div>
  )
}
