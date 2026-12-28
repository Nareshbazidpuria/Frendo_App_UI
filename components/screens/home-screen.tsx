'use client'

import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  ChevronRight,
  Compass,
  HeartHandshake,
  Laugh,
  Sparkles,
  User,
  WandSparkles,
} from 'lucide-react'
import { useFrendo } from '@/lib/frendo-store'
import { actionStyles } from '@/lib/action-styles'
import type { Character as CharacterType } from '@/lib/frendo-data'
import { cn } from '@/lib/utils'
import { OnlineDot, SectionLabel } from '@/components/frendo/ui'

const moods = [
  { label: 'Need to talk', characterId: 'iris', icon: HeartHandshake },
  { label: 'Tell me a story', characterId: 'yuki', icon: Sparkles },
  { label: 'Help me focus', characterId: 'mira', icon: Compass },
  { label: 'Make me laugh', characterId: 'leo', icon: Laugh },
]

const GUEST_COMPANION_IDS = ['kaito', 'sora', 'iris', 'yuki']

export function HomeScreen() {
  const {
    signedIn,
    account,
    getCharacter,
    messagesByChar,
    chatIds,
    openSignUp,
  } = useFrendo()

  const featured = getCharacter('aria') as CharacterType
  const heroCharacter = (signedIn ? getCharacter(chatIds[0]) : featured) ?? featured
  const heroMessages = messagesByChar[heroCharacter.id] ?? []
  const lastMessage = heroMessages[heroMessages.length - 1]
  const heroPreview = lastMessage
    ? `${lastMessage.from === 'user' ? 'You: ' : ''}${lastMessage.text}`
    : heroCharacter.tagline
  const heroHref = signedIn ? `/chat/${heroCharacter.id}` : `/character/${heroCharacter.id}`

  const companionIds = signedIn ? chatIds.slice(0, 5) : GUEST_COMPANION_IDS
  const companions = companionIds
    .map((id) => getCharacter(id))
    .filter((character): character is CharacterType => Boolean(character))

  return (
    <div className="h-full overflow-y-auto no-scrollbar">
      <div className="safe-top px-5 pb-32">
        <header className="flex items-center justify-between gap-4 pt-2">
          <div>
            <p className="text-[12.5px] font-medium text-muted-foreground">
              {signedIn ? 'Good evening' : 'Welcome, explorer'}
            </p>
            <h1 className="mt-0.5 font-display text-[27px] font-semibold leading-tight tracking-[-0.02em]">
              {signedIn ? (account?.name.split(' ')[0] ?? 'Alex') : 'Your world awaits'}
            </h1>
          </div>
          <Link
            href="/profile"
            aria-label="Open your profile"
            className="relative size-11 shrink-0 overflow-hidden rounded-full border border-line-strong bg-glass outline-none transition-transform focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-95"
          >
            {signedIn ? (
              <Image
                src="/images/user-alex.webp"
                alt={account?.name ?? 'Alex Rivera'}
                fill
                sizes="44px"
                className="object-cover"
              />
            ) : (
              <span className="flex h-full w-full items-center justify-center text-muted-foreground">
                <User className="size-5" />
              </span>
            )}
          </Link>
        </header>

        {!signedIn && (
          <div className="mt-4 flex items-center gap-3 rounded-2xl border border-line bg-glass px-4 py-3 backdrop-blur-md">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/20 text-accent">
              <Sparkles className="size-4" />
            </span>
            <p className="flex-1 text-[12.5px] leading-snug text-muted-foreground">
              <span className="font-semibold text-foreground">Guest preview</span> · 3 free messages
              included. Explore at your own pace.
            </p>
            <button
              type="button"
              onClick={() =>
                openSignUp({
                  mode: 'signup',
                  context: 'general',
                  title: 'Your story starts here',
                  message: 'Create your free account to save characters, call your companions and keep every conversation.',
                  redirect: '/home',
                })
              }
              className={actionStyles({ variant: 'glass', size: 'sm', className: 'h-8 shrink-0 px-3.5 text-xs' })}
            >
              Sign up
            </button>
          </div>
        )}

        <section aria-labelledby="home-hero-heading" className="mt-5">
          <SectionLabel>
            {signedIn ? 'Jump back in' : 'Featured this week'}
          </SectionLabel>
          <Link
            href={heroHref}
            aria-label={
              signedIn
                ? `Continue chatting with ${heroCharacter.name}`
                : `Meet ${heroCharacter.name}`
            }
            className="pop-enter group relative mt-2.5 block h-[184px] overflow-hidden rounded-[28px] border border-line-strong bg-card outline-none transition-transform active:scale-[0.99] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <Image
              src={heroCharacter.image}
              alt=""
              fill
              priority
              sizes="398px"
              className="object-cover object-[center_18%] transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/10" />
            <div className="absolute inset-0 flex flex-col justify-between p-4">
              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1 rounded-full border border-line-strong bg-background/50 px-2.5 py-1 text-[10.5px] font-medium uppercase tracking-[0.14em] text-muted-foreground backdrop-blur-md">
                  {heroCharacter.relationship}
                </span>
              </div>
              <div className="max-w-[64%]">
                <h2
                  id="home-hero-heading"
                  className="font-display text-[24px] font-semibold leading-none tracking-tight"
                >
                  {heroCharacter.name}
                </h2>
                <p className="mt-2 line-clamp-2 text-[12.5px] leading-relaxed text-foreground/80">
                  {signedIn ? heroPreview : heroCharacter.tagline}
                </p>
                <span className={cn(actionStyles({ size: 'sm' }), 'pointer-events-none mt-3')}>
                  {signedIn ? 'Continue chat' : 'Meet ' + heroCharacter.name}
                  <ArrowRight className="size-3.5" />
                </span>
              </div>
            </div>
          </Link>
        </section>

        <section aria-labelledby="home-mood-heading" className="mt-6">
          <h2 id="home-mood-heading" className="font-display text-[16px] font-semibold tracking-tight">
            What do you need today?
          </h2>
          <div className="-mx-5 mt-3 flex gap-2 overflow-x-auto px-5 pb-1 no-scrollbar">
            {moods.map((mood) => {
              const Icon = mood.icon
              return (
                <Link
                  key={mood.characterId}
                  href={`/character/${mood.characterId}`}
                  className="flex h-10 shrink-0 items-center gap-2 rounded-full border border-line bg-glass px-4 text-[13px] font-medium text-foreground/90 backdrop-blur-md transition-colors hover:bg-glass-strong outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <Icon className="size-4 text-accent" />
                  {mood.label}
                </Link>
              )
            })}
          </div>
        </section>

        <section aria-labelledby="home-people-heading" className="mt-6">
          <div className="flex items-end justify-between gap-4">
            <h2 id="home-people-heading" className="font-display text-[16px] font-semibold tracking-tight">
              {signedIn ? 'Your people' : 'Get to know them'}
            </h2>
            {signedIn && (
              <Link
                href="/chats"
                className="rounded-full text-[12.5px] font-medium text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                View all
              </Link>
            )}
          </div>
          <div className="-mx-5 mt-3 flex gap-4 overflow-x-auto px-5 pb-1 no-scrollbar">
            {companions.map((character) => (
              <Link
                key={character.id}
                href={signedIn ? `/chat/${character.id}` : `/character/${character.id}`}
                className="group flex w-[64px] shrink-0 flex-col items-center gap-2 rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <span className="relative size-16 rounded-full border border-line-strong bg-card p-0.5 transition-transform group-active:scale-95">
                  <span className="relative block h-full w-full overflow-hidden rounded-full">
                    <Image
                      src={character.image}
                      alt=""
                      fill
                      sizes="64px"
                      className="object-cover object-[center_20%]"
                    />
                  </span>
                  {character.online && <OnlineDot className="absolute bottom-0.5 right-0.5" />}
                </span>
                <span className="max-w-full truncate text-[12px] font-medium text-foreground/90">
                  {character.name}
                </span>
              </Link>
            ))}
          </div>
        </section>

        <Link
          href="/create"
          className="mt-6 flex items-center gap-3.5 rounded-[26px] border border-line bg-card/70 p-4 outline-none transition-colors hover:bg-card focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <span className="btn-gradient flex size-12 shrink-0 items-center justify-center rounded-2xl text-primary-foreground">
            <WandSparkles className="size-[22px]" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-display text-[15px] font-semibold tracking-tight">
              Imagine someone new
            </span>
            <span className="mt-0.5 block text-[12.5px] leading-snug text-muted-foreground">
              A mentor, a muse, a friend who lives in your world. Design them in a few steps.
            </span>
          </span>
          <ChevronRight className="size-5 shrink-0 text-muted-foreground" />
        </Link>
      </div>
    </div>
  )
}
