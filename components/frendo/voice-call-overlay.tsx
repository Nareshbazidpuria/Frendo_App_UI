'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { Lock, Mic, MicOff, PhoneOff, Volume2, VolumeX } from 'lucide-react'
import { useFrendo } from '@/lib/frendo-store'
import { formatDuration } from '@/lib/frendo-data'
import { cn } from '@/lib/utils'
import { Waveform } from './ui'

function CallControl({
  label,
  active,
  onClick,
  children,
}: {
  label: string
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <div className="flex w-16 flex-col items-center gap-2">
      <button
        type="button"
        aria-label={label}
        aria-pressed={active}
        onClick={onClick}
        className={cn(
          'flex size-[60px] items-center justify-center rounded-full border backdrop-blur-xl transition-all duration-200 outline-none active:scale-95 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
          active
            ? 'border-transparent bg-foreground text-background'
            : 'border-line-strong bg-glass-strong text-foreground hover:bg-glass-strong',
        )}
      >
        {children}
      </button>
      <span className="text-[11px] font-medium text-muted-foreground">{label}</span>
    </div>
  )
}

export function VoiceCallOverlay() {
  const { activeCallId, getCharacter, endCall } = useFrendo()
  const character = activeCallId ? getCharacter(activeCallId) : undefined

  const [seconds, setSeconds] = useState(0)
  const [connected, setConnected] = useState(false)
  const [muted, setMuted] = useState(false)
  const [speaker, setSpeaker] = useState(true)

  useEffect(() => {
    if (!activeCallId) return
    setSeconds(0)
    setConnected(false)
    setMuted(false)
    setSpeaker(true)
    const connectTimer = window.setTimeout(() => setConnected(true), 1400)
    const tick = window.setInterval(() => setSeconds((value) => value + 1), 1000)
    return () => {
      window.clearTimeout(connectTimer)
      window.clearInterval(tick)
    }
  }, [activeCallId])

  if (!activeCallId || !character) return null

  const elapsed = formatDuration(seconds)

  return (
    <div
      className="fade-in absolute inset-0 z-[85] overflow-hidden bg-background"
      role="dialog"
      aria-modal="true"
      aria-label={`Voice call with ${character.name}`}
    >
      <Image
        src={character.image}
        alt=""
        fill
        sizes="430px"
        className="scale-110 object-cover opacity-40 blur-2xl"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/60 to-background" />

      <div className="safe-top relative flex h-full flex-col px-6">
        <div className="flex justify-center pt-4">
          <span className="flex items-center gap-1.5 rounded-full border border-line-strong bg-glass px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground backdrop-blur-md">
            <Lock className="size-3" />
            Frendo voice
          </span>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center pb-4">
          <div className="relative mb-8">
            <span className="call-ring absolute inset-0 rounded-full border border-primary/50" />
            <span className="call-ring-delayed absolute inset-0 rounded-full border border-accent/40" />
            <div className="relative size-44 overflow-hidden rounded-full border-2 border-line-strong shadow-[0_0_70px_-10px_rgba(124,92,255,0.75)]">
              <Image
                src={character.image}
                alt={`Portrait of ${character.name}`}
                fill
                sizes="176px"
                className="object-cover"
              />
            </div>
          </div>

          <h2 className="font-display text-[28px] font-semibold tracking-tight">{character.name}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{character.relationship}</p>
          <p
            className="mt-3 font-display text-sm tabular-nums text-foreground/90"
            aria-live="polite"
          >
            {connected ? `Connected · ${elapsed}` : 'Connecting…'}
          </p>
          <Waveform active={connected} className="mt-7 h-12" />
        </div>

        <div className="call-safe flex items-center justify-center gap-8 pb-4">
          <CallControl label={muted ? 'Unmute' : 'Mute'} active={muted} onClick={() => setMuted((v) => !v)}>
            {muted ? <MicOff className="size-5" /> : <Mic className="size-5" />}
          </CallControl>

          <div className="flex w-20 flex-col items-center gap-2">
            <button
              type="button"
              aria-label={`End call with ${character.name}`}
              onClick={() => endCall(elapsed)}
              className="flex size-[76px] items-center justify-center rounded-full bg-destructive text-destructive-foreground shadow-[0_18px_40px_-12px_rgba(255,77,109,0.8)] transition-transform duration-200 outline-none active:scale-95 hover:brightness-110 focus-visible:ring-2 focus-visible:ring-destructive focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <PhoneOff className="size-7" />
            </button>
            <span className="text-[11px] font-medium text-muted-foreground">End call</span>
          </div>

          <CallControl label="Speaker" active={speaker} onClick={() => setSpeaker((v) => !v)}>
            {speaker ? <Volume2 className="size-5" /> : <VolumeX className="size-5" />}
          </CallControl>
        </div>
      </div>
    </div>
  )
}
