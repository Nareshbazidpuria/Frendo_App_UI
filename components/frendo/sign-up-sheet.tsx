'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { ShieldCheck } from 'lucide-react'
import { useFrendo } from '@/lib/frendo-store'
import { actionStyles } from '@/lib/action-styles'
import { FrendoGlyph } from './logo'
import { GoogleSignInButton } from './google-button'

export function SignUpSheet() {
  const router = useRouter()
  const { signUp, closeSignUp } = useFrendo()

  useEffect(() => {
    if (!signUp) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeSignUp()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [signUp, closeSignUp])

  if (!signUp) return null

  const isSignUp = signUp.mode === 'signup'

  function goToAuth() {
    if (!signUp) return
    const path = isSignUp ? '/signup' : '/login'
    const target = signUp.redirect ? `${path}?redirect=${encodeURIComponent(signUp.redirect)}` : path
    // Keep the pending request in the store: the auth screen consumes it on success.
    router.push(target)
  }

  function handleGoogleSignedIn(pendingRedirect: string | null) {
    if (pendingRedirect) router.push(pendingRedirect)
  }

  return (
    <div
      className="absolute inset-0 z-[80] flex items-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="signup-sheet-title"
      aria-describedby="signup-sheet-description"
    >
      <button
        type="button"
        aria-label="Close"
        onClick={closeSignUp}
        className="fade-in absolute inset-0 bg-background/70 backdrop-blur-sm"
      />
      <div className="sheet-enter sheet-safe relative max-h-[94%] w-full overflow-y-auto rounded-t-[2rem] border-t border-line-strong bg-card px-6 pt-3 shadow-[0_-30px_80px_-20px_rgba(0,0,0,0.9)] no-scrollbar">
        <div className="mx-auto mb-5 h-1.5 w-10 rounded-full bg-line-strong" />
        <div className="pop-enter mx-auto flex size-14 items-center justify-center rounded-[20px] btn-gradient text-primary-foreground">
          <FrendoGlyph className="size-8" />
        </div>
        <p className="mt-4 text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
          {isSignUp ? 'Join Frendo' : 'Welcome back'}
        </p>
        <h2
          id="signup-sheet-title"
          className="mt-2 text-center font-display text-[24px] font-semibold leading-tight tracking-tight text-balance"
        >
          {signUp.title}
        </h2>
        <p
          id="signup-sheet-description"
          className="mx-auto mt-2.5 max-w-[300px] text-center text-sm leading-relaxed text-muted-foreground text-pretty"
        >
          {signUp.message}
        </p>

        <GoogleSignInButton onSignedIn={handleGoogleSignedIn} className="mt-6" />

        <div className="mt-3.5 flex items-center gap-3 text-[10.5px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
          <span aria-hidden="true" className="h-px flex-1 bg-line" />
          or use email
          <span aria-hidden="true" className="h-px flex-1 bg-line" />
        </div>

        <button
          type="button"
          onClick={goToAuth}
          className={actionStyles({ size: 'lg', className: 'mt-3.5 w-full' })}
        >
          {isSignUp ? 'Create free account' : 'Sign in'}
        </button>
        {isSignUp && (
          <p className="mt-2 text-center text-xs text-muted-foreground">
            Free to start · No card needed
          </p>
        )}

        {signUp.secondaryLabel && (
          <button
            type="button"
            onClick={() => {
              closeSignUp()
              signUp.onSecondary?.()
            }}
            className={actionStyles({
              variant: 'glass',
              size: 'lg',
              className: isSignUp ? 'mt-3 w-full' : 'mt-3 w-full',
            })}
          >
            {signUp.secondaryLabel}
          </button>
        )}

        <button
          type="button"
          onClick={closeSignUp}
          className={actionStyles({ variant: 'ghost', size: 'md', className: 'mt-2 w-full' })}
        >
          Continue exploring as guest
        </button>

        <p className="mt-3 flex items-center justify-center gap-1.5 pb-1 text-[11px] text-muted-foreground">
          <ShieldCheck className="size-3.5" />
          Private by design. You&apos;re always in control.
        </p>
      </div>
    </div>
  )
}
