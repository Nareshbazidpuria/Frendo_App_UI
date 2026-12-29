'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  Lock,
  LockKeyhole,
  Mail,
  MailCheck,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { useFrendo } from '@/lib/frendo-store'
import { actionStyles } from '@/lib/action-styles'
import { cn } from '@/lib/utils'
import { FrendoLogo } from './logo'
import { OtpInput } from './otp-input'

type Step = 'email' | 'verify' | 'reset' | 'done'
type ResetErrors = Partial<Record<'password' | 'confirm', string>>

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const CODE_LENGTH = 6
const RESEND_SECONDS = 30
const SIMULATED_DELAY = 650

const emptyCode = () => Array.from({ length: CODE_LENGTH }, () => '')

const fieldBase =
  'h-[52px] w-full rounded-2xl border bg-surface/80 pl-11 pr-4 text-base text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:ring-2'
const fieldOk = 'border-line focus:border-primary/60 focus:ring-primary/20'
const fieldError = 'border-destructive/60 focus:border-destructive focus:ring-destructive/20'

const linkStyles =
  'rounded-sm font-medium text-accent underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background'

// Preview-only stand-in for a code that would be issued by the server in production.
function generateCode() {
  return Array.from({ length: CODE_LENGTH }, () => Math.floor(Math.random() * 10)).join('')
}

function wait(ms: number) {
  return new Promise((resolve) => window.setTimeout(resolve, ms))
}

const STEP_ICON: Record<Step, typeof KeyRound> = {
  email: KeyRound,
  verify: MailCheck,
  reset: LockKeyhole,
  done: Check,
}

const STEP_EYEBROW: Record<Step, string> = {
  email: 'Account recovery',
  verify: 'Verify it’s you',
  reset: 'Almost there',
  done: 'All done',
}

const STEP_TITLE: Record<Step, ReactNode> = {
  email: (
    <>
      Forgot your <span className="text-gradient">password?</span>
    </>
  ),
  verify: (
    <>
      Check your <span className="text-gradient">inbox.</span>
    </>
  ),
  reset: (
    <>
      Set a new <span className="text-gradient">password.</span>
    </>
  ),
  done: (
    <>
      You&apos;re all <span className="text-gradient">set.</span>
    </>
  ),
}

export function ForgotPasswordScreen({ initialEmail }: { initialEmail?: string }) {
  const router = useRouter()
  const { showToast } = useFrendo()

  const [step, setStep] = useState<Step>('email')
  const [email, setEmail] = useState(() =>
    initialEmail && EMAIL_PATTERN.test(initialEmail.trim()) ? initialEmail.trim() : '',
  )
  const [emailError, setEmailError] = useState<string | null>(null)
  const [sentCode, setSentCode] = useState<string | null>(null)
  const [digits, setDigits] = useState<string[]>(emptyCode)
  const [codeError, setCodeError] = useState<string | null>(null)
  const [cooldown, setCooldown] = useState(0)
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [errors, setErrors] = useState<ResetErrors>({})
  const [loading, setLoading] = useState(false)

  const code = digits.join('')
  const isComplete = digits.every(Boolean)
  const isLongEnough = password.length >= 8
  const hasNumberOrSymbol = /[\d\W_]/.test(password)
  const cooling = cooldown > 0

  useEffect(() => {
    if (!cooling) return
    const timer = window.setInterval(() => {
      setCooldown((current) => Math.max(0, current - 1))
    }, 1000)
    return () => window.clearInterval(timer)
  }, [cooling])

  const stepNumber = step === 'email' ? 1 : step === 'verify' ? 2 : 3

  async function handleSendCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (loading) return
    const trimmed = email.trim()
    if (!trimmed) {
      setEmailError('Enter your email address.')
      return
    }
    if (!EMAIL_PATTERN.test(trimmed)) {
      setEmailError('That email doesn\u2019t look right.')
      return
    }

    setEmailError(null)
    setEmail(trimmed)
    setLoading(true)
    await wait(SIMULATED_DELAY)
    setSentCode(generateCode())
    setDigits(emptyCode())
    setCodeError(null)
    setCooldown(RESEND_SECONDS)
    setLoading(false)
    setStep('verify')
    showToast(`We sent a ${CODE_LENGTH}-digit code to ${trimmed}.`)
  }

  async function handleResend() {
    if (loading || cooling) return
    setLoading(true)
    await wait(SIMULATED_DELAY)
    setSentCode(generateCode())
    setDigits(emptyCode())
    setCodeError(null)
    setCooldown(RESEND_SECONDS)
    setLoading(false)
    showToast(`New code sent to ${email}.`)
  }

  async function handleVerify(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (loading || !isComplete) return
    if (code !== sentCode) {
      setCodeError('That code doesn\u2019t match. Check it and try again.')
      return
    }
    setCodeError(null)
    setLoading(true)
    await wait(SIMULATED_DELAY)
    setLoading(false)
    setStep('reset')
  }

  async function handleReset(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (loading) return

    const next: ResetErrors = {}
    if (!password) next.password = 'Enter a new password.'
    else if (!isLongEnough) next.password = 'Use at least 8 characters.'
    else if (!hasNumberOrSymbol) next.password = 'Add a number or symbol.'
    if (!confirm) next.confirm = 'Re-enter your new password.'
    else if (confirm !== password) next.confirm = 'Passwords don\u2019t match.'
    setErrors(next)
    if (Object.keys(next).length > 0) return

    setLoading(true)
    await wait(SIMULATED_DELAY)
    setLoading(false)
    setStep('done')
  }

  function backToEmail() {
    setStep('email')
    setDigits(emptyCode())
    setCodeError(null)
    setCooldown(0)
  }

  function goBack() {
    if (step === 'verify') {
      backToEmail()
      return
    }
    if (step === 'reset') {
      setStep('verify')
      return
    }
    router.push('/login')
  }

  function backToSignIn() {
    showToast('Password updated. Sign in with your new password.')
    router.push('/login')
  }

  const StepIcon = STEP_ICON[step]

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
            {step === 'email' || step === 'done' ? (
              <Link
                href="/login"
                aria-label="Back to sign in"
                className={actionStyles({ variant: 'glass', size: 'iconSm' })}
              >
                <ArrowLeft className="size-[18px]" />
              </Link>
            ) : (
              <button
                type="button"
                onClick={goBack}
                aria-label="Back"
                className={actionStyles({ variant: 'glass', size: 'iconSm' })}
              >
                <ArrowLeft className="size-[18px]" />
              </button>
            )}
            <FrendoLogo
              markClassName="size-8 rounded-[11px]"
              glyphClassName="size-5"
              wordClassName="text-[18px]"
              className="gap-2"
            />
            <span aria-hidden="true" className="size-9" />
          </div>

          <div className="mt-5 flex items-center gap-1.5" aria-hidden="true">
            {[1, 2, 3].map((segment) => (
              <span
                key={segment}
                className={cn(
                  'h-1 flex-1 rounded-full transition-colors duration-300',
                  segment <= stepNumber ? 'bg-primary' : 'bg-line-strong',
                )}
              />
            ))}
          </div>
          <p className="sr-only" aria-live="polite">
            Step {stepNumber} of 3
          </p>

          <header className="mt-4 text-center">
            <div
              key={step}
              className="pop-enter mx-auto flex size-14 items-center justify-center rounded-[20px] btn-gradient text-primary-foreground"
            >
              <StepIcon aria-hidden="true" className="size-7" />
            </div>
            <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
              {STEP_EYEBROW[step]}
            </p>
            <h1 className="mx-auto mt-1 max-w-[320px] font-display text-[28px] font-semibold leading-[1.12] tracking-[-0.03em] text-balance">
              {STEP_TITLE[step]}
            </h1>
            <p className="mx-auto mt-2 max-w-[320px] text-[13px] leading-relaxed text-muted-foreground text-pretty">
              {step === 'email' && (
                <>
                  Enter the email linked to your account and we&apos;ll send you a{' '}
                  {CODE_LENGTH}-digit verification code.
                </>
              )}
              {step === 'verify' && (
                <>
                  We sent a {CODE_LENGTH}-digit code to{' '}
                  <span className="font-medium text-foreground break-all">{email}</span>. Enter it
                  below to confirm it&apos;s you.
                </>
              )}
              {step === 'reset' && (
                <>Choose a new password for your account. Make it something you&apos;ll remember.</>
              )}
              {step === 'done' && (
                <>Your password has been updated. Sign in to pick up right where you left off.</>
              )}
            </p>
          </header>

          {step === 'email' && (
            <form onSubmit={handleSendCode} noValidate className="mt-5 flex flex-col gap-3">
              <div>
                <label
                  htmlFor="reset-email"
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
                    id="reset-email"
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
                      if (emailError) setEmailError(null)
                    }}
                    aria-invalid={emailError ? true : undefined}
                    aria-describedby={emailError ? 'reset-email-error' : undefined}
                    className={cn(fieldBase, emailError ? fieldError : fieldOk)}
                  />
                </div>
                {emailError && (
                  <p
                    id="reset-email-error"
                    role="alert"
                    className="mt-1.5 text-[12px] text-destructive"
                  >
                    {emailError}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className={actionStyles({ size: 'lg', className: 'mt-0.5 w-full' })}
              >
                {loading ? (
                  <>
                    <Loader2 className="size-[18px] animate-spin" />
                    Sending code&hellip;
                  </>
                ) : (
                  <>
                    Send {CODE_LENGTH}-digit code
                    <ArrowRight className="size-[18px]" />
                  </>
                )}
              </button>

              <p className="text-center text-[11.5px] leading-relaxed text-muted-foreground">
                We&apos;ll email you a single-use code to confirm it&apos;s really you.
              </p>
            </form>
          )}

          {step === 'verify' && (
            <form onSubmit={handleVerify} noValidate className="mt-5 flex flex-col gap-3">
              <OtpInput
                value={digits}
                onChange={(next) => {
                  setDigits(next)
                  if (codeError) setCodeError(null)
                }}
                invalid={Boolean(codeError)}
                disabled={loading}
                describedBy={codeError ? 'reset-code-error' : undefined}
              />

              {codeError && (
                <p id="reset-code-error" role="alert" className="text-[12px] text-destructive">
                  {codeError}
                </p>
              )}

              <button
                type="submit"
                disabled={loading || !isComplete}
                className={actionStyles({ size: 'lg', className: 'mt-0.5 w-full' })}
              >
                {loading ? (
                  <>
                    <Loader2 className="size-[18px] animate-spin" />
                    Verifying&hellip;
                  </>
                ) : (
                  <>
                    Verify code
                    <ArrowRight className="size-[18px]" />
                  </>
                )}
              </button>

              {sentCode && (
                <div className="flex items-start gap-2 rounded-xl border border-dashed border-line-strong bg-glass px-3 py-2.5 text-[12px] leading-snug text-muted-foreground">
                  <Sparkles aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-accent" />
                  <p>
                    Preview build — no email is sent. Your verification code is{' '}
                    <span className="font-mono font-semibold tracking-[0.2em] text-foreground">
                      {sentCode}
                    </span>
                    .
                  </p>
                </div>
              )}

              <p className="text-center text-[12.5px] text-muted-foreground">
                Didn&apos;t get it?{' '}
                {cooling ? (
                  <span className="tabular-nums">Resend code in {cooldown}s</span>
                ) : (
                  <button
                    type="button"
                    onClick={handleResend}
                    disabled={loading}
                    className={cn(linkStyles, 'disabled:opacity-50')}
                  >
                    Resend code
                  </button>
                )}
              </p>

              <button
                type="button"
                onClick={backToEmail}
                className="mx-auto rounded-sm text-[12px] font-medium text-muted-foreground underline-offset-4 outline-none hover:text-foreground hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Use a different email
              </button>
            </form>
          )}

          {step === 'reset' && (
            <form onSubmit={handleReset} noValidate className="mt-5 flex flex-col gap-3">
              <div>
                <label
                  htmlFor="reset-password"
                  className="mb-1.5 block text-[12.5px] font-medium text-foreground/85"
                >
                  New password
                </label>
                <div className="relative">
                  <Lock
                    aria-hidden="true"
                    className="pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-muted-foreground"
                  />
                  <input
                    id="reset-password"
                    name="new-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    placeholder="At least 8 characters"
                    autoFocus
                    value={password}
                    onChange={(event) => {
                      setPassword(event.target.value)
                      if (errors.password) setErrors((current) => ({ ...current, password: undefined }))
                    }}
                    aria-invalid={errors.password ? true : undefined}
                    aria-describedby={errors.password ? 'reset-password-error' : 'reset-password-hint'}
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

                <ul
                  id="reset-password-hint"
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

                {errors.password && (
                  <p
                    id="reset-password-error"
                    role="alert"
                    className="mt-1.5 text-[12px] text-destructive"
                  >
                    {errors.password}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="reset-confirm"
                  className="mb-1.5 block text-[12.5px] font-medium text-foreground/85"
                >
                  Confirm new password
                </label>
                <div className="relative">
                  <Lock
                    aria-hidden="true"
                    className="pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-muted-foreground"
                  />
                  <input
                    id="reset-confirm"
                    name="confirm-password"
                    type={showConfirm ? 'text' : 'password'}
                    autoComplete="new-password"
                    placeholder="Repeat your new password"
                    value={confirm}
                    onChange={(event) => {
                      setConfirm(event.target.value)
                      if (errors.confirm) setErrors((current) => ({ ...current, confirm: undefined }))
                    }}
                    aria-invalid={errors.confirm ? true : undefined}
                    aria-describedby={errors.confirm ? 'reset-confirm-error' : undefined}
                    className={cn(fieldBase, 'pr-14', errors.confirm ? fieldError : fieldOk)}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm((current) => !current)}
                    aria-label={showConfirm ? 'Hide password' : 'Show password'}
                    aria-pressed={showConfirm}
                    className="absolute right-2 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-xl text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {showConfirm ? (
                      <EyeOff className="size-[18px]" />
                    ) : (
                      <Eye className="size-[18px]" />
                    )}
                  </button>
                </div>
                {errors.confirm && (
                  <p id="reset-confirm-error" role="alert" className="mt-1.5 text-[12px] text-destructive">
                    {errors.confirm}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className={actionStyles({ size: 'lg', className: 'mt-0.5 w-full' })}
              >
                {loading ? (
                  <>
                    <Loader2 className="size-[18px] animate-spin" />
                    Updating password&hellip;
                  </>
                ) : (
                  <>
                    Update password
                    <ArrowRight className="size-[18px]" />
                  </>
                )}
              </button>
            </form>
          )}

          {step === 'done' && (
            <div className="mt-5 flex flex-col gap-3">
              <div className="rounded-2xl border border-online/25 bg-online/10 px-4 py-3.5 text-center">
                <p className="flex items-center justify-center gap-1.5 text-[13px] font-semibold text-online">
                  <ShieldCheck aria-hidden="true" className="size-4" />
                  Password updated
                </p>
                <p className="mt-1 text-[12.5px] leading-relaxed text-muted-foreground">
                  Use your new password next time you sign in. Your old one no longer works.
                </p>
              </div>

              <button
                type="button"
                onClick={backToSignIn}
                className={actionStyles({ size: 'lg', className: 'w-full' })}
              >
                Back to sign in
                <ArrowRight className="size-[18px]" />
              </button>
            </div>
          )}

          <div className="mt-auto pt-5 text-center">
            <p className="text-[13px] text-muted-foreground">
              Remembered it?{' '}
              <Link
                href="/login"
                className="rounded-sm font-semibold text-foreground underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Back to sign in
              </Link>
            </p>
            <p className="mt-2 flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground">
              <ShieldCheck aria-hidden="true" className="size-3.5" />
              Never share your code — Frendo will never ask for it.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
