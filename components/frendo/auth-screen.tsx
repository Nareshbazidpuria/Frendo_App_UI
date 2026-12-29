'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState, type FormEvent } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Compass,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  ShieldCheck,
  User,
} from 'lucide-react'
import { useFrendo } from '@/lib/frendo-store'
import { actionStyles } from '@/lib/action-styles'
import { cn } from '@/lib/utils'
import { FrendoLogo } from './logo'
import { GoogleSignInButton } from './google-button'

type AuthMode = 'signup' | 'signin'
type FieldErrors = Partial<Record<'name' | 'email' | 'password' | 'terms', string>>

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const COMPANIONS = [
  { src: '/images/characters/aria.webp', alt: 'Aria' },
  { src: '/images/characters/kaito.webp', alt: 'Kaito' },
  { src: '/images/characters/sora.webp', alt: 'Sora' },
]

const fieldBase =
  'h-[52px] w-full rounded-2xl border bg-surface/80 pl-11 pr-4 text-base text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:ring-2'

const fieldOk = 'border-line focus:border-primary/60 focus:ring-primary/20'
const fieldError = 'border-destructive/60 focus:border-destructive focus:ring-destructive/20'

function resolveRedirect(raw?: string) {
  if (!raw) return undefined
  if (!raw.startsWith('/') || raw.startsWith('//')) return undefined
  if (raw === '/login' || raw === '/signup' || raw === '/') return undefined
  if (raw.startsWith('/login?') || raw.startsWith('/signup?')) return undefined
  return raw
}

export function AuthScreen({ mode, redirect }: { mode: AuthMode; redirect?: string }) {
  const router = useRouter()
  const { completeAuth, signUp, closeSignUp } = useFrendo()
  const isSignUp = mode === 'signup'
  const safeRedirect = resolveRedirect(redirect)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [acceptedTerms, setAcceptedTerms] = useState(false)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const isLongEnough = password.length >= 8
  const hasNumberOrSymbol = /[\d\W_]/.test(password)

  const switchHref = `${isSignUp ? '/login' : '/signup'}${
    safeRedirect ? `?redirect=${encodeURIComponent(safeRedirect)}` : ''
  }`

  const forgotHref = EMAIL_PATTERN.test(email.trim())
    ? `/forgot-password?email=${encodeURIComponent(email.trim())}`
    : '/forgot-password'

  function clearFieldError(field: keyof FieldErrors) {
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }))
    }
    if (formError) setFormError(null)
  }

  function validate(): FieldErrors {
    const next: FieldErrors = {}
    if (isSignUp && !name.trim()) next.name = 'Tell us what to call you.'
    if (!email.trim()) next.email = 'Enter your email address.'
    else if (!EMAIL_PATTERN.test(email.trim())) next.email = 'That email doesn\u2019t look right.'
    if (!password) next.password = 'Enter your password.'
    else if (isSignUp && !isLongEnough) next.password = 'Use at least 8 characters.'
    else if (isSignUp && !hasNumberOrSymbol) next.password = 'Add a number or symbol.'
    if (isSignUp && !acceptedTerms) next.terms = 'Please accept the terms to continue.'
    return next
  }

  function handleGoogleSignedIn(pendingRedirect: string | null) {
    const target = safeRedirect ?? pendingRedirect
    if (target) {
      router.push(target)
    } else if (signUp) {
      router.back()
    } else {
      router.push('/home')
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting) return

    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setFormError('A couple of details still need your attention.')
      return
    }

    setFormError(null)
    setSubmitting(true)
    const hadPendingRequest = Boolean(signUp)
    await new Promise((resolve) => window.setTimeout(resolve, 650))
    const pendingRedirect = completeAuth({
      mode,
      name: isSignUp ? name.trim() : undefined,
      email: email.trim(),
    })
    const target = safeRedirect ?? pendingRedirect
    if (target) {
      router.push(target)
    } else if (hadPendingRequest) {
      router.back()
    } else {
      router.push('/home')
    }
  }

  return (
    <div className="relative h-full overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src="/images/aurora.webp"
          alt=""
          fill
          priority
          sizes="430px"
          className="object-cover object-bottom opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/55 to-background" />
        <div className="glow-breathe absolute -top-20 left-1/2 size-64 -translate-x-1/2 rounded-full bg-primary/20 blur-3xl" />
      </div>

      <div className="relative h-full overflow-y-auto no-scrollbar">
        <div className="safe-top flex min-h-full flex-col px-5 pb-6">
          <div className="flex items-center justify-between pt-2">
            <Link
              href="/"
              onClick={() => closeSignUp()}
              aria-label="Back to welcome screen"
              className={actionStyles({ variant: 'glass', size: 'iconSm' })}
            >
              <ArrowLeft className="size-[18px]" />
            </Link>
            <FrendoLogo
              markClassName="size-8 rounded-[11px]"
              glyphClassName="size-5"
              wordClassName="text-[18px]"
              className="gap-2"
            />
            <span aria-hidden="true" className="size-9" />
          </div>

          <header className="mt-4 text-center">
            <div
              role="img"
              aria-label="Aria, Kaito and Sora — a few of your Frendo companions"
              className="mx-auto flex w-fit items-center"
            >
              {COMPANIONS.map((companion, index) => (
                <span
                  key={companion.src}
                  className={cn(
                    'relative size-11 overflow-hidden rounded-full border-2 border-background bg-card shadow-[0_8px_20px_-8px_rgba(0,0,0,0.9)]',
                    index > 0 && '-ml-3',
                  )}
                >
                  <Image
                    src={companion.src}
                    alt=""
                    fill
                    priority
                    sizes="44px"
                    className="object-cover object-[center_22%]"
                  />
                </span>
              ))}
            </div>
            <p className="mt-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
              {isSignUp ? 'Join Frendo' : 'Welcome back'}
            </p>
            <h1 className="mx-auto mt-1 max-w-[320px] font-display text-[28px] font-semibold leading-[1.12] tracking-[-0.03em] text-balance">
              {isSignUp ? (
                <>
                  Your story <span className="text-gradient">starts here.</span>
                </>
              ) : (
                <>
                  Good to see <span className="text-gradient">you again.</span>
                </>
              )}
            </h1>
            <p className="mx-auto mt-2 max-w-[320px] text-[13px] leading-relaxed text-muted-foreground text-pretty">
              {isSignUp
                ? 'Create your free account and meet someone who gets you.'
                : 'Sign in to pick up right where you left off \u2014 your companions have missed you.'}
            </p>
          </header>

          <GoogleSignInButton
            onSignedIn={handleGoogleSignedIn}
            disabled={submitting}
            className="mt-5"
          />

          <div className="mt-4 flex items-center gap-3 text-[10.5px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
            <span aria-hidden="true" className="h-px flex-1 bg-line" />
            {isSignUp ? 'or sign up with email' : 'or sign in with email'}
            <span aria-hidden="true" className="h-px flex-1 bg-line" />
          </div>

          <form onSubmit={handleSubmit} noValidate className="mt-4 flex flex-col gap-3">
            {isSignUp && (
              <div>
                <label
                  htmlFor="auth-name"
                  className="mb-1.5 block text-[12.5px] font-medium text-foreground/85"
                >
                  Your name
                </label>
                <div className="relative">
                  <User
                    aria-hidden="true"
                    className="pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-muted-foreground"
                  />
                  <input
                    id="auth-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Alex Rivera"
                    value={name}
                    onChange={(event) => {
                      setName(event.target.value)
                      clearFieldError('name')
                    }}
                    aria-invalid={errors.name ? true : undefined}
                    aria-describedby={errors.name ? 'auth-name-error' : undefined}
                    className={cn(fieldBase, errors.name ? fieldError : fieldOk)}
                  />
                </div>
                {errors.name && (
                  <p id="auth-name-error" role="alert" className="mt-1.5 text-[12px] text-destructive">
                    {errors.name}
                  </p>
                )}
              </div>
            )}

            <div>
              <label
                htmlFor="auth-email"
                className="mb-1.5 block text-[12.5px] font-medium text-foreground/85"
              >
                Email address
              </label>
              <div className="relative">
                <Mail
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-muted-foreground"
                />
                <input
                  id="auth-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  autoCapitalize="none"
                  spellCheck={false}
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value)
                    clearFieldError('email')
                  }}
                  aria-invalid={errors.email ? true : undefined}
                  aria-describedby={errors.email ? 'auth-email-error' : undefined}
                  className={cn(fieldBase, 'pr-4', errors.email ? fieldError : fieldOk)}
                />
              </div>
              {errors.email && (
                <p id="auth-email-error" role="alert" className="mt-1.5 text-[12px] text-destructive">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between gap-3">
                <label
                  htmlFor="auth-password"
                  className="block text-[12.5px] font-medium text-foreground/85"
                >
                  Password
                </label>
                {!isSignUp && (
                  <Link
                    href={forgotHref}
                    className="rounded-sm text-[12px] font-medium text-accent underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    Forgot password?
                  </Link>
                )}
              </div>
              <div className="relative">
                <Lock
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-muted-foreground"
                />
                <input
                  id="auth-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete={isSignUp ? 'new-password' : 'current-password'}
                  placeholder={isSignUp ? 'At least 8 characters' : 'Your password'}
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value)
                    clearFieldError('password')
                  }}
                  aria-invalid={errors.password ? true : undefined}
                  aria-describedby={
                    errors.password
                      ? 'auth-password-error'
                      : isSignUp
                        ? 'auth-password-hint'
                        : undefined
                  }
                  className={cn(fieldBase, 'pr-14', errors.password ? fieldError : fieldOk)}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((current) => !current)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  aria-pressed={showPassword}
                  className="absolute right-2 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-xl text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {showPassword ? (
                    <EyeOff className="size-[18px]" />
                  ) : (
                    <Eye className="size-[18px]" />
                  )}
                </button>
              </div>

              {isSignUp && (
                <ul
                  id="auth-password-hint"
                  aria-label="Password requirements"
                  className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11.5px] text-muted-foreground"
                >
                  <li
                    className={cn(
                      'flex items-center gap-1.5 transition-colors',
                      isLongEnough && 'text-online',
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'flex size-4 items-center justify-center rounded-full border',
                        isLongEnough ? 'border-online/40 bg-online/15' : 'border-line-strong',
                      )}
                    >
                      <Check className="size-2.5" />
                    </span>
                    8+ characters
                  </li>
                  <li
                    className={cn(
                      'flex items-center gap-1.5 transition-colors',
                      hasNumberOrSymbol && 'text-online',
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'flex size-4 items-center justify-center rounded-full border',
                        hasNumberOrSymbol ? 'border-online/40 bg-online/15' : 'border-line-strong',
                      )}
                    >
                      <Check className="size-2.5" />
                    </span>
                    A number or symbol
                  </li>
                </ul>
              )}

              {errors.password && (
                <p
                  id="auth-password-error"
                  role="alert"
                  className="mt-1.5 text-[12px] text-destructive"
                >
                  {errors.password}
                </p>
              )}
            </div>

            {isSignUp && (
              <div>
                <label className="flex cursor-pointer items-start gap-2.5 text-[12.5px] leading-relaxed text-muted-foreground">
                  <input
                    type="checkbox"
                    name="terms"
                    checked={acceptedTerms}
                    onChange={(event) => {
                      setAcceptedTerms(event.target.checked)
                      clearFieldError('terms')
                    }}
                    aria-invalid={errors.terms ? true : undefined}
                    aria-describedby={errors.terms ? 'auth-terms-error' : undefined}
                    className="peer sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={cn(
                      'mt-0.5 flex size-[18px] shrink-0 items-center justify-center rounded-md border transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background',
                      acceptedTerms
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-line-strong bg-glass',
                    )}
                  >
                    {acceptedTerms && <Check className="size-3" />}
                  </span>
                  <span>
                    I agree to Frendo&rsquo;s{' '}
                    <span className="font-medium text-foreground underline underline-offset-2">
                      Terms of Service
                    </span>{' '}
                    and{' '}
                    <span className="font-medium text-foreground underline underline-offset-2">
                      Privacy Policy
                    </span>
                    .
                  </span>
                </label>
                {errors.terms && (
                  <p
                    id="auth-terms-error"
                    role="alert"
                    className="mt-1.5 text-[12px] text-destructive"
                  >
                    {errors.terms}
                  </p>
                )}
              </div>
            )}

            {formError && (
              <p
                role="alert"
                className="rounded-xl border border-destructive/25 bg-destructive/10 px-3.5 py-2.5 text-[12.5px] leading-snug text-destructive"
              >
                {formError}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className={actionStyles({ size: 'lg', className: 'mt-0.5 w-full' })}
            >
              {submitting ? (
                <>
                  <Loader2 className="size-[18px] animate-spin" />
                  {isSignUp ? 'Creating your account\u2026' : 'Signing in\u2026'}
                </>
              ) : (
                <>
                  {isSignUp ? 'Create free account' : 'Sign in'}
                  <ArrowRight className="size-[18px]" />
                </>
              )}
            </button>

            {isSignUp && (
              <p className="text-center text-[11.5px] text-muted-foreground">
                Free to start · No card needed
              </p>
            )}
          </form>

          <Link
            href="/explore"
            className={actionStyles({ variant: 'glass', size: 'lg', className: 'mt-4 w-full' })}
          >
            <Compass className="size-[18px]" />
            {isSignUp ? 'Explore as guest first' : 'Continue as guest'}
          </Link>

          <div className="mt-auto pt-4 text-center">
            <p className="text-[13px] text-muted-foreground">
              {isSignUp ? 'Already have an account? ' : 'New to Frendo? '}
              <Link
                href={switchHref}
                className="rounded-sm font-semibold text-foreground underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                {isSignUp ? 'Sign in' : 'Create an account'}
              </Link>
            </p>
            <p className="mt-2 flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground">
              <ShieldCheck aria-hidden="true" className="size-3.5" />
              Private by design. You&apos;re always in control.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
