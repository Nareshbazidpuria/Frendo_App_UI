'use client'

import { useState } from 'react'
import { Loader2 } from 'lucide-react'
import { useFrendo } from '@/lib/frendo-store'
import { cn } from '@/lib/utils'
import { GoogleIcon } from './google-icon'

export function GoogleSignInButton({
  onSignedIn,
  disabled,
  className,
}: {
  onSignedIn: (pendingRedirect: string | null) => void
  disabled?: boolean
  className?: string
}) {
  const { continueWithGoogle } = useFrendo()
  const [connecting, setConnecting] = useState(false)

  async function handleClick() {
    if (connecting || disabled) return
    setConnecting(true)
    await new Promise((resolve) => window.setTimeout(resolve, 900))
    const pendingRedirect = continueWithGoogle()
    setConnecting(false)
    onSignedIn(pendingRedirect)
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={disabled || connecting}
      aria-busy={connecting || undefined}
      className={cn(
        'inline-flex h-[54px] w-full shrink-0 items-center justify-center gap-2.5 rounded-2xl bg-foreground px-6 text-[15px] font-semibold text-background outline-none transition-[transform,background-color,opacity] duration-200 select-none hover:bg-foreground/90 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        className,
      )}
    >
      {connecting ? (
        <>
          <Loader2 className="size-[18px] animate-spin" />
          Connecting to Google&hellip;
        </>
      ) : (
        <>
          <GoogleIcon className="size-[18px]" />
          Continue with Google
        </>
      )}
    </button>
  )
}
