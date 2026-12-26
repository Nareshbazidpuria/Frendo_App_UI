'use client'

import Image from 'next/image'
import { useState, type ReactNode } from 'react'
import {
  Bell,
  Check,
  ChevronDown,
  ChevronRight,
  LifeBuoy,
  Lock,
  LogOut,
  Mail,
  Moon,
  ShieldCheck,
  Sparkles,
  User,
} from 'lucide-react'
import { USER } from '@/lib/frendo-data'
import { useFrendo } from '@/lib/frendo-store'
import { actionStyles } from '@/lib/action-styles'
import { cn } from '@/lib/utils'
import { BottomSheet, SectionLabel, Toggle } from '@/components/frendo/ui'

type SheetKind = 'appearance' | 'help' | 'signout' | null

const FAQS = [
  {
    q: 'How do companion memories work?',
    a: 'Each companion remembers the details you share — names, moments and little things that matter — so every conversation feels like a continuation, not a restart.',
  },
  {
    q: 'What can I do as a guest?',
    a: 'Guests can browse every character, read full profiles and send 3 free messages to any companion. A free account unlocks unlimited messages, voice calls and custom characters.',
  },
  {
    q: 'How do voice calls work?',
    a: 'Open a conversation and tap the phone icon to start a call. You can mute, switch to speaker or end the call whenever you like.',
  },
  {
    q: 'What is included in Frendo Plus?',
    a: 'Your Frendo Plus trial includes 500 messages and 120 voice minutes each month, plus unlimited custom characters and priority replies.',
  },
]

const iconBoxClass =
  'flex size-9 shrink-0 items-center justify-center rounded-xl bg-glass text-foreground/85'

const rowClass =
  'flex w-full items-center gap-3 px-4 py-3.5 text-left outline-none transition-colors hover:bg-glass focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring'

export function ProfileScreen() {
  const { signedIn, openSignUp, signOut, showToast } = useFrendo()
  const [sheet, setSheet] = useState<SheetKind>(null)
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [checkIns, setCheckIns] = useState(true)
  const [drops, setDrops] = useState(false)
  const [memories, setMemories] = useState(true)

  return (
    <div className="relative h-full overflow-hidden">
      <div className="h-full overflow-y-auto no-scrollbar">
        <div className="safe-top px-5 pb-32">
        <header className="pt-2">
          <h1 className="font-display text-[27px] font-semibold leading-tight tracking-[-0.02em]">
            Profile
          </h1>
          <p className="mt-1 text-[13px] text-muted-foreground">
            {signedIn ? 'Your account, your world.' : 'You’re exploring Frendo as a guest.'}
          </p>
        </header>

        <section className="mt-4 flex items-center gap-3.5 rounded-[26px] border border-line bg-card/70 p-4">
          <span className="relative block size-16 shrink-0 overflow-hidden rounded-full border border-line-strong bg-surface">
            {signedIn ? (
              <Image
                src={USER.avatar}
                alt={USER.name}
                fill
                sizes="64px"
                className="object-cover object-[center_18%]"
              />
            ) : (
              <span className="flex h-full w-full items-center justify-center bg-glass text-muted-foreground">
                <User className="size-6" />
              </span>
            )}
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <h2 className="truncate font-display text-[19px] font-semibold tracking-tight">
                {signedIn ? USER.name : 'Guest explorer'}
              </h2>
              {signedIn && (
                <span className="flex shrink-0 items-center gap-1 rounded-full bg-primary/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent">
                  <Sparkles className="size-3" />
                  Plus
                </span>
              )}
            </div>
            <p className="mt-0.5 truncate text-[12.5px] text-muted-foreground">
              {signedIn ? USER.email : 'Limited access preview'}
            </p>
            <p className="mt-1 text-[11.5px] text-muted-foreground">
              {signedIn ? USER.planDetail : 'Browse freely · 3 free messages included'}
            </p>
          </div>
        </section>

        {!signedIn ? (
          <section className="mt-3 rounded-[26px] border border-line-strong bg-card/70 p-4">
            <div className="flex items-start gap-3">
              <span className="btn-gradient flex size-11 shrink-0 items-center justify-center rounded-2xl text-primary-foreground">
                <Sparkles className="size-5" />
              </span>
              <div className="min-w-0">
                <h2 className="font-display text-[16px] font-semibold tracking-tight">
                  Make Frendo yours
                </h2>
                <p className="mt-1 text-[12.5px] leading-relaxed text-muted-foreground text-pretty">
                  Save the characters you love, call them anytime and create unlimited companions
                  of your own.
                </p>
              </div>
            </div>
            <div className="mt-4 flex gap-2.5">
              <button
                type="button"
                onClick={() =>
                  openSignUp({
                    mode: 'signup',
                    context: 'general',
                    title: 'Make Frendo yours',
                    message:
                      'Create your free account to unlock calls, unlimited messages and characters of your own.',
                  })
                }
                className={actionStyles({ className: 'flex-1' })}
              >
                Create free account
              </button>
              <button
                type="button"
                onClick={() =>
                  openSignUp({
                    mode: 'signin',
                    context: 'general',
                    title: 'Welcome back',
                    message: 'Sign in to pick up right where you left off.',
                  })
                }
                className={actionStyles({ variant: 'glass' })}
              >
                Sign in
              </button>
            </div>
          </section>
        ) : (
          <section
            aria-labelledby="profile-plan-heading"
            className="mt-3 rounded-[26px] border border-line-strong bg-card/70 p-4"
          >
            <div className="flex items-start gap-3">
              <span className="btn-gradient flex size-11 shrink-0 items-center justify-center rounded-2xl text-primary-foreground">
                <Sparkles className="size-5" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h2
                    id="profile-plan-heading"
                    className="truncate font-display text-[16px] font-semibold tracking-tight"
                  >
                    {USER.plan}
                  </h2>
                  <span className="flex shrink-0 items-center gap-1 rounded-full border border-online/30 bg-online/10 px-2.5 py-1 text-[10.5px] font-medium text-online">
                    <span className="size-1.5 rounded-full bg-online" />
                    Active
                  </span>
                </div>
                <p className="mt-0.5 text-[12.5px] text-muted-foreground">{USER.planDetail}</p>
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-3.5 border-t border-line pt-4">
              <UsageRow
                label="Messages this month"
                used={USER.messagesUsed}
                total={USER.messagesTotal}
              />
              <UsageRow label="Voice minutes" used={USER.voiceUsed} total={USER.voiceTotal} />
            </div>
            <p className="mt-3 text-[11px] text-muted-foreground">
              Usage limits reset on the 1st of each month.
            </p>
          </section>
        )}

        <section className="mt-6" aria-labelledby="profile-preferences-heading">
          <SectionLabel>
            <span id="profile-preferences-heading">Preferences</span>
          </SectionLabel>
          <div className="mt-2.5 overflow-hidden rounded-[26px] border border-line bg-card/70">
            <button type="button" onClick={() => setSheet('appearance')} className={rowClass}>
              <span className={iconBoxClass}>
                <Moon className="size-[18px]" />
              </span>
              <span className="flex-1">
                <span className="block text-[14px] font-medium">Appearance</span>
                <span className="mt-0.5 block text-[11.5px] text-muted-foreground">
                  Theme &amp; display
                </span>
              </span>
              <span className="text-[12px] font-medium text-muted-foreground">Midnight</span>
              <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
            </button>
            <div className="mx-4 ml-[60px] h-px bg-line" />
            <ToggleRow
              icon={<Bell className="size-[18px]" />}
              title="Daily check-ins"
              description="A gentle hello from your companions"
              checked={checkIns}
              onChange={setCheckIns}
            />
            <div className="mx-4 ml-[60px] h-px bg-line" />
            <ToggleRow
              icon={<Sparkles className="size-[18px]" />}
              title="New character drops"
              description="Fresh faces, once a week"
              checked={drops}
              onChange={setDrops}
            />
          </div>
        </section>

        <section className="mt-6" aria-labelledby="profile-privacy-heading">
          <SectionLabel>
            <span id="profile-privacy-heading">Privacy</span>
          </SectionLabel>
          <div className="mt-2.5 overflow-hidden rounded-[26px] border border-line bg-card/70">
            <div className="flex items-center gap-3 px-4 py-3.5">
              <span className={iconBoxClass}>
                <ShieldCheck className="size-[18px]" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[14px] font-medium">Private conversations</p>
                <p className="mt-0.5 text-[11.5px] text-muted-foreground">
                  Only you can see your chats.
                </p>
              </div>
              <span className="flex shrink-0 items-center gap-1 text-[11.5px] font-medium text-online">
                <Lock className="size-3" />
                Always on
              </span>
            </div>
            <div className="mx-4 ml-[60px] h-px bg-line" />
            <ToggleRow
              icon={<Sparkles className="size-[18px]" />}
              title="Personalised memories"
              description="Let companions remember what matters to you"
              checked={memories}
              onChange={setMemories}
            />
          </div>
        </section>

        <section className="mt-6" aria-labelledby="profile-support-heading">
          <SectionLabel>
            <span id="profile-support-heading">Support</span>
          </SectionLabel>
          <div className="mt-2.5 overflow-hidden rounded-[26px] border border-line bg-card/70">
            <button type="button" onClick={() => setSheet('help')} className={rowClass}>
              <span className={iconBoxClass}>
                <LifeBuoy className="size-[18px]" />
              </span>
              <span className="flex-1">
                <span className="block text-[14px] font-medium">Help &amp; support</span>
                <span className="mt-0.5 block text-[11.5px] text-muted-foreground">
                  Answers, tips and ways to reach us
                </span>
              </span>
              <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
            </button>
            <div className="mx-4 ml-[60px] h-px bg-line" />
            <a href="mailto:support@frendo.app" className={rowClass}>
              <span className={iconBoxClass}>
                <Mail className="size-[18px]" />
              </span>
              <span className="flex-1">
                <span className="block text-[14px] font-medium">Contact us</span>
                <span className="mt-0.5 block text-[11.5px] text-muted-foreground">
                  support@frendo.app
                </span>
              </span>
              <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
            </a>
          </div>
        </section>

        {signedIn && (
          <button
            type="button"
            onClick={() => setSheet('signout')}
            className={actionStyles({ variant: 'danger', size: 'lg', className: 'mt-6 w-full' })}
          >
            <LogOut className="size-[18px]" />
            Sign out
          </button>
        )}

          <p className="mt-6 text-center text-[11px] leading-relaxed text-muted-foreground">
            Frendo 1.0 · Your AI. Your Connection. Your World.
          </p>
        </div>
      </div>

      <BottomSheet
        open={sheet === 'appearance'}
        onClose={() => setSheet(null)}
        title="Appearance"
      >
        <p className="-mt-1 text-[12.5px] leading-relaxed text-muted-foreground">
          Frendo is designed dark-first for calm, late-night conversations.
        </p>
        <div className="mt-4 flex flex-col gap-2.5 pb-2">
          <ThemeRow
            label="Midnight"
            description="Deep space dark — the signature Frendo look"
            swatch="linear-gradient(140deg, #090b14 0%, #1c1f3a 55%, #5a78ff 135%)"
            selected
          />
          <ThemeRow
            label="Light"
            description="Bright and airy"
            swatch="linear-gradient(140deg, #f6f7fc 0%, #dfe3f5 100%)"
            badge="Soon"
          />
          <ThemeRow
            label="Match system"
            description="Follow your device setting"
            swatch="linear-gradient(115deg, #f6f7fc 0%, #dfe3f5 49%, #090b14 51%, #1c1f3a 100%)"
            badge="Soon"
          />
        </div>
      </BottomSheet>

      <BottomSheet open={sheet === 'help'} onClose={() => setSheet(null)} title="Help & support">
        <p className="-mt-1 text-[12.5px] text-muted-foreground">
          Quick answers to the things people ask most.
        </p>
        <div className="mt-3 flex flex-col gap-2 pb-2">
          {FAQS.map((faq, index) => {
            const open = openFaq === index
            return (
              <div
                key={faq.q}
                className="overflow-hidden rounded-2xl border border-line bg-surface/60"
              >
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOpenFaq(open ? null : index)}
                  className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                >
                  <span className="text-[13.5px] font-medium">{faq.q}</span>
                  <ChevronDown
                    className={cn(
                      'size-4 shrink-0 text-muted-foreground transition-transform duration-200',
                      open && 'rotate-180',
                    )}
                  />
                </button>
                {open && (
                  <p className="px-4 pb-3.5 text-[12.5px] leading-relaxed text-muted-foreground">
                    {faq.a}
                  </p>
                )}
              </div>
            )
          })}
        </div>
        <a
          href="mailto:support@frendo.app"
          className={actionStyles({ variant: 'glass', size: 'lg', className: 'mt-3 w-full' })}
        >
          <Mail className="size-[18px]" />
          Contact support
        </a>
        <p className="mt-2 pb-1 text-center text-[11px] text-muted-foreground">
          We usually reply within a day.
        </p>
      </BottomSheet>

      <BottomSheet
        open={sheet === 'signout'}
        onClose={() => setSheet(null)}
        title="Sign out of Frendo?"
      >
        <p className="-mt-1 text-[13px] leading-relaxed text-muted-foreground">
          You can sign back in anytime and pick up right where you left off. Your characters will
          be waiting.
        </p>
        <div className="mt-4 flex gap-2.5 pb-1">
          <button
            type="button"
            onClick={() => {
              setSheet(null)
              showToast('Still here. Where to next?')
            }}
            className={actionStyles({ variant: 'glass', size: 'lg', className: 'flex-1' })}
          >
            Stay signed in
          </button>
          <button
            type="button"
            onClick={() => {
              setSheet(null)
              signOut()
            }}
            className={actionStyles({ variant: 'dangerSolid', size: 'lg', className: 'flex-1' })}
          >
            Sign out
          </button>
        </div>
      </BottomSheet>
    </div>
  )
}

function UsageRow({ label, used, total }: { label: string; used: number; total: number }) {
  const percent = Math.min(100, Math.round((used / total) * 100))
  return (
    <div>
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-[12.5px] font-medium text-foreground/90">{label}</span>
        <span className="text-[11.5px] tabular-nums text-muted-foreground">
          <span className="font-medium text-foreground/85">{used}</span> of {total}
        </span>
      </div>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={used}
        className="mt-2 h-1.5 overflow-hidden rounded-full bg-glass-strong"
      >
        <div
          className="btn-gradient h-full rounded-full transition-[width] duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )
}

function ToggleRow({
  icon,
  title,
  description,
  checked,
  onChange,
}: {
  icon: ReactNode
  title: string
  description: string
  checked: boolean
  onChange: (value: boolean) => void
}) {
  return (
    <div className="flex items-center gap-3 px-4 py-3.5">
      <span className={iconBoxClass}>{icon}</span>
      <div className="min-w-0 flex-1">
        <p className="text-[14px] font-medium">{title}</p>
        <p className="mt-0.5 text-[11.5px] leading-snug text-muted-foreground">{description}</p>
      </div>
      <Toggle checked={checked} onChange={onChange} label={title} />
    </div>
  )
}

function ThemeRow({
  label,
  description,
  swatch,
  selected = false,
  badge,
}: {
  label: string
  description: string
  swatch: string
  selected?: boolean
  badge?: string
}) {
  return (
    <button
      type="button"
      disabled={!selected}
      aria-pressed={selected}
      className={cn(
        'flex w-full items-center gap-3 rounded-2xl border p-3 text-left outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring',
        selected
          ? 'border-primary/60 bg-primary/10'
          : 'border-line bg-surface/50 opacity-70',
      )}
    >
      <span
        aria-hidden="true"
        className="size-10 shrink-0 rounded-xl border border-line-strong"
        style={{ background: swatch }}
      />
      <span className="min-w-0 flex-1">
        <span className="block text-[14px] font-medium">{label}</span>
        <span className="mt-0.5 block text-[11.5px] leading-snug text-muted-foreground">
          {description}
        </span>
      </span>
      {selected ? (
        <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <Check className="size-3" strokeWidth={3} />
        </span>
      ) : (
        badge && (
          <span className="shrink-0 rounded-full border border-line bg-glass px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
            {badge}
          </span>
        )
      )}
    </button>
  )
}
