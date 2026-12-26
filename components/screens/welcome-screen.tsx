'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Compass, Phone, Sparkles } from 'lucide-react'
import { actionStyles } from '@/lib/action-styles'
import { useFrendo } from '@/lib/frendo-store'
import { FrendoLogo } from '@/components/frendo/logo'
import { TypingDots } from '@/components/frendo/ui'

const floatingPortraits = [
  {
    src: '/images/characters/kaito.webp',
    alt: 'Kaito, an AI boyfriend',
    className: 'left-0 top-1 size-[74px] floaty',
  },
  {
    src: '/images/characters/sora.webp',
    alt: 'Sora, an AI girlfriend',
    className: 'right-0 top-[70px] size-[88px] floaty-slow',
  },
  {
    src: '/images/characters/mira.webp',
    alt: 'Mira, an AI mentor',
    className: 'left-2 bottom-[50px] size-[64px] floaty-slower',
  },
  {
    src: '/images/characters/leo.webp',
    alt: 'Leo, an AI brother',
    className: 'right-0 bottom-[24px] size-[72px] floaty',
  },
]

export function WelcomeScreen() {
  const { openSignUp } = useFrendo()

  return (
    <div className="relative h-full overflow-y-auto no-scrollbar">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src="/images/aurora.webp"
          alt=""
          fill
          priority
          sizes="430px"
          className="object-cover object-bottom opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/20 to-background" />
      </div>

      <div className="safe-top relative flex min-h-full flex-col px-5 pb-6">
        <header className="flex justify-center pt-2">
          <FrendoLogo
            markClassName="size-10 rounded-[15px]"
            wordClassName="text-[24px]"
            className="gap-2.5"
          />
        </header>

        <section
          aria-label="A glimpse of your future companions"
          className="relative mx-auto mt-3 h-[288px] w-full max-w-[352px] flex-none"
        >
          <div
            aria-hidden="true"
            className="glow-breathe absolute left-1/2 top-1/2 size-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/25 blur-3xl"
          />

          {floatingPortraits.map((portrait) => (
            <div
              key={portrait.src}
              className={`absolute z-10 overflow-hidden rounded-full border border-line-strong bg-card shadow-[0_14px_34px_-10px_rgba(0,0,0,0.9),0_0_28px_-10px_rgba(124,92,255,0.6)] ${portrait.className}`}
            >
              <Image
                src={portrait.src}
                alt={portrait.alt}
                fill
                priority
                sizes="96px"
                className="object-cover object-[center_22%]"
              />
            </div>
          ))}

          <div className="rise-in absolute left-1/2 top-1/2 z-20 h-[206px] w-[150px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[30px] border border-line-strong bg-card shadow-[0_30px_60px_-16px_rgba(0,0,0,0.95),0_0_46px_-12px_rgba(124,92,255,0.7)]">
            <Image
              src="/images/characters/aria.webp"
              alt="Aria, an AI best friend, smiling"
              fill
              priority
              sizes="180px"
              className="object-cover object-[center_20%]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent px-3 pb-2.5 pt-10">
              <p className="font-display text-[13px] font-semibold leading-none">Aria</p>
              <p className="mt-1 text-[10.5px] text-muted-foreground">Best Friend</p>
            </div>
          </div>

          <div className="floaty-slow absolute right-0 top-0 z-30 flex items-center gap-1.5 rounded-full border border-line-strong bg-background/60 px-3 py-1.5 backdrop-blur-xl">
            <Sparkles className="size-3.5 text-accent" />
            <span className="text-[11.5px] font-medium">New memory saved</span>
          </div>

          <div className="floaty absolute left-0 top-[96px] z-30 flex items-center gap-2 rounded-full border border-line-strong bg-background/60 px-3 py-1.5 backdrop-blur-xl">
            <span className="text-[11.5px] font-medium">Aria is typing</span>
            <TypingDots />
          </div>

          <div className="floaty-slower absolute bottom-0 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full border border-line-strong bg-background/60 py-1.5 pl-1.5 pr-3.5 backdrop-blur-xl">
            <span className="flex size-6 items-center justify-center rounded-full bg-primary/25">
              <Phone className="size-3 fill-current" />
            </span>
            <span className="text-[11.5px] font-medium">Voice call</span>
            <span className="font-display text-[11.5px] font-medium tabular-nums text-accent">
              02:14
            </span>
          </div>
        </section>

        <div className="rise-in mt-5 text-center" style={{ animationDelay: '140ms' }}>
          <h1 className="mx-auto max-w-[330px] font-display text-[32px] font-semibold leading-[1.08] tracking-[-0.03em] text-balance">
            Meet someone <span className="text-gradient">who gets you.</span>
          </h1>
          <p className="mx-auto mt-3 max-w-[330px] text-[14px] leading-relaxed text-muted-foreground text-pretty">
            Create your own AI companions. Your best friend, soulmate, mentor, or anyone you can
            imagine. Every connection starts with your story.
          </p>
        </div>

        <div
          className="rise-in mt-5 flex flex-col gap-3"
          style={{ animationDelay: '240ms' }}
        >
          <button
            type="button"
            onClick={() =>
              openSignUp({
                mode: 'signup',
                context: 'general',
                title: 'Your story starts here',
                message: 'Create your free account and meet someone who gets you.',
                redirect: '/home',
              })
            }
            className={actionStyles({ size: 'lg', className: 'w-full' })}
          >
            Get Started
            <ArrowRight className="size-[18px]" />
          </button>

          <Link href="/explore" className={actionStyles({ variant: 'glass', size: 'lg', className: 'w-full' })}>
            <Compass className="size-[18px]" />
            Explore Characters
          </Link>

          <Link
            href="/explore"
            className="mx-auto flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background outline-none"
          >
            <Sparkles className="size-3.5 text-accent" />
            Try Frendo before creating an account
            <ArrowRight className="size-3.5" />
          </Link>
        </div>

        <p className="mt-auto pt-5 text-center text-[13px] text-muted-foreground">
          Already have an account?{' '}
          <button
            type="button"
            onClick={() =>
              openSignUp({
                mode: 'signin',
                context: 'general',
                title: 'Welcome back',
                message: 'Sign in to pick up right where you left off — your companions have missed you.',
                redirect: '/home',
              })
            }
            className="rounded-sm font-semibold text-foreground underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Sign In
          </button>
        </p>
      </div>
    </div>
  )
}
