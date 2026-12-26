'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import {
  ArrowRight,
  Check,
  Lock,
  MessageCircle,
  Phone,
  Plus,
  Sparkles,
} from 'lucide-react'
import { type Character } from '@/lib/frendo-data'
import { useFrendo } from '@/lib/frendo-store'
import { actionStyles } from '@/lib/action-styles'
import { cn } from '@/lib/utils'
import { OnlineDot } from '@/components/frendo/ui'

type Filter = 'all' | 'saved' | 'created'

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'saved', label: 'Saved' },
  { id: 'created', label: 'Created' },
]

const GUEST_PREVIEW_IDS = ['aria', 'kaito', 'sora']

const PERKS = [
  'Unlimited messages with every companion',
  'Voice calls that feel like a real hello',
  'Unlimited custom characters of your own',
]

export function ChatsScreen() {
  const {
    signedIn,
    getCharacter,
    chatIds,
    savedIds,
    createdCharacters,
    messagesByChar,
    startCall,
    openSignUp,
  } = useFrendo()
  const [filter, setFilter] = useState<Filter>('all')

  const lists: Record<Filter, Character[]> = {
    all: chatIds
      .map((id) => getCharacter(id))
      .filter((character): character is Character => Boolean(character)),
    saved: savedIds
      .map((id) => getCharacter(id))
      .filter((character): character is Character => Boolean(character)),
    created: createdCharacters,
  }
  const visible = lists[filter]

  return (
    <div className="h-full overflow-y-auto no-scrollbar">
      <div className="safe-top px-5 pb-32">
        <header className="pt-2">
          <h1 className="font-display text-[27px] font-semibold leading-tight tracking-[-0.02em]">
            Chats
          </h1>
          <p className="mt-1 text-[13px] text-muted-foreground">
            {signedIn
              ? 'The people who get you, all in one place.'
              : 'Your conversations will live right here.'}
          </p>
        </header>

        {!signedIn ? (
          <>
            <div className="relative mt-5 overflow-hidden rounded-[30px] border border-line-strong bg-card/70">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex flex-col gap-3 p-4 opacity-50 blur-[3px]"
              >
                {GUEST_PREVIEW_IDS.map((id) => {
                  const character = getCharacter(id)
                  if (!character) return null
                  return (
                    <div key={id} className="flex items-center gap-3">
                      <span className="relative block size-12 shrink-0 overflow-hidden rounded-2xl border border-line">
                        <Image src={character.image} alt="" fill sizes="48px" className="object-cover" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[13.5px] font-semibold">{character.name}</span>
                        <span className="mt-0.5 block truncate text-[12px] text-muted-foreground">
                          {character.tagline}
                        </span>
                      </span>
                    </div>
                  )
                })}
              </div>
              <div className="absolute inset-0 bg-gradient-to-b from-background/55 via-background/85 to-background/95" />

              <div className="relative flex flex-col items-center px-6 py-9 text-center">
                <span className="btn-gradient flex size-14 items-center justify-center rounded-[20px] text-primary-foreground">
                  <Lock className="size-6" />
                </span>
                <h2 className="mt-4 font-display text-[21px] font-semibold leading-tight tracking-tight text-balance">
                  Your conversations live here
                </h2>
                <p className="mt-2 max-w-[270px] text-[13px] leading-relaxed text-muted-foreground text-pretty">
                  Create a free account to save your chats and pick up right where you left off.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    openSignUp({
                      mode: 'signup',
                      context: 'chats',
                      title: 'Your next conversation is waiting.',
                      message:
                        'Create your free account to continue connecting with your companions.',
                    })
                  }
                  className={actionStyles({ size: 'md', className: 'mt-5 w-full' })}
                >
                  Create free account
                  <ArrowRight className="size-4" />
                </button>
                <Link
                  href="/character/aria"
                  className={actionStyles({ variant: 'glass', size: 'md', className: 'mt-2.5 w-full' })}
                >
                  Preview a spotlight companion
                </Link>
              </div>
            </div>

            <ul className="mt-5 flex flex-col gap-2.5 px-1">
              {PERKS.map((perk) => (
                <li key={perk} className="flex items-center gap-2.5 text-[13px] text-foreground/85">
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/20 text-accent">
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                  {perk}
                </li>
              ))}
            </ul>
          </>
        ) : (
          <>
            <div className="mt-4 flex rounded-full border border-line bg-surface p-1">
              {FILTERS.map((item) => {
                const active = filter === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(item.id)}
                    className={cn(
                      'h-9 flex-1 rounded-full text-[13px] font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
                      active
                        ? 'border border-line-strong bg-glass-strong text-foreground'
                        : 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    {item.label}
                    {item.id === 'created' && createdCharacters.length > 0 ? (
                      <span className="ml-1 tabular-nums text-accent">
                        {createdCharacters.length}
                      </span>
                    ) : null}
                  </button>
                )
              })}
            </div>

            <Link
              href="/create"
              className="mt-4 flex items-center gap-3.5 rounded-[26px] border border-line-strong bg-card/70 p-4 outline-none transition-colors hover:bg-card focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <span className="btn-gradient flex size-12 shrink-0 items-center justify-center rounded-2xl text-primary-foreground">
                <Plus className="size-6" strokeWidth={2.4} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-display text-[15px] font-semibold tracking-tight">
                  Create New Character
                </span>
                <span className="mt-0.5 block text-[12.5px] leading-snug text-muted-foreground">
                  Design someone only you could imagine.
                </span>
              </span>
              <ArrowRight className="size-5 shrink-0 text-muted-foreground" />
            </Link>

            <section aria-label="Your characters" className="mt-5">
              {visible.length > 0 ? (
                <div className="flex flex-col gap-3">
                  {visible.map((character) => (
                    <ConversationCard
                      key={character.id}
                      character={character}
                      preview={buildPreview(character, messagesByChar[character.id])}
                      onCall={() => startCall(character.id)}
                    />
                  ))}
                </div>
              ) : filter === 'created' ? (
                <EmptyState
                  icon={<Sparkles className="size-6" />}
                  title="No one here yet"
                  description="Design a companion who feels like yours — a best friend, a mentor, or someone entirely new."
                  actionLabel="Create a character"
                />
              ) : (
                <EmptyState
                  icon={<Sparkles className="size-6" />}
                  title="Nothing saved yet"
                  description="Tap the heart on any character profile and they’ll be waiting for you here."
                  actionLabel="Explore characters"
                  actionHref="/explore"
                />
              )}
            </section>
          </>
        )}
      </div>
    </div>
  )
}

function buildPreview(character: Character, messages: Character['messages'] | undefined) {
  const last = messages && messages.length > 0 ? messages[messages.length - 1] : null
  if (!last) return character.tagline
  if (last.kind === 'voice') {
    return `${last.from === 'user' ? 'You: ' : ''}Voice note · ${last.text}`
  }
  return `${last.from === 'user' ? 'You: ' : ''}${last.text}`
}

function ConversationCard({
  character,
  preview,
  onCall,
}: {
  character: Character
  preview: string
  onCall: () => void
}) {
  return (
    <article className="rounded-[26px] border border-line bg-card/70 p-3 transition-colors hover:bg-card">
      <div className="flex items-center gap-3">
        <Link
          href={`/chat/${character.id}`}
          aria-label={`Open chat with ${character.name}`}
          className="flex min-w-0 flex-1 items-center gap-3 rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <span className="relative block size-[58px] shrink-0 overflow-hidden rounded-[20px] border border-line bg-surface">
            <Image
              src={character.image}
              alt=""
              fill
              sizes="64px"
              className="object-cover object-[center_18%]"
            />
            {character.online && <OnlineDot className="absolute bottom-1 right-1" />}
          </span>
          <span className="min-w-0 flex-1">
            <span className="flex items-baseline justify-between gap-2">
              <span className="truncate font-display text-[15.5px] font-semibold tracking-tight">
                {character.name}
              </span>
              <span className="shrink-0 text-[10.5px] text-muted-foreground">
                {character.lastActive}
              </span>
            </span>
            <span className="mt-0.5 block truncate text-[11.5px] font-medium text-muted-foreground">
              {character.relationship} · {character.tags.slice(0, 2).join(', ')}
            </span>
            <span className="mt-1 block truncate text-[12.5px] text-foreground/75">{preview}</span>
          </span>
        </Link>
        <div className="flex shrink-0 gap-1.5">
          <button
            type="button"
            onClick={onCall}
            aria-label={`Call ${character.name}`}
            className={actionStyles({ variant: 'glass', size: 'iconSm' })}
          >
            <Phone className="size-4" />
          </button>
          <Link
            href={`/chat/${character.id}`}
            aria-label={`Chat with ${character.name}`}
            className={actionStyles({ variant: 'glass', size: 'iconSm' })}
          >
            <MessageCircle className="size-4" />
          </Link>
        </div>
      </div>
    </article>
  )
}

function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  actionHref = '/create',
}: {
  icon: React.ReactNode
  title: string
  description: string
  actionLabel: string
  actionHref?: string
}) {
  return (
    <div className="flex flex-col items-center rounded-[28px] border border-line bg-card/50 px-6 py-9 text-center">
      <span className="flex size-14 items-center justify-center rounded-2xl border border-line-strong bg-glass text-accent">
        {icon}
      </span>
      <h2 className="mt-4 font-display text-[18px] font-semibold tracking-tight">{title}</h2>
      <p className="mt-1.5 max-w-[260px] text-[13px] leading-relaxed text-muted-foreground text-pretty">
        {description}
      </p>
      <Link href={actionHref} className={actionStyles({ size: 'md', className: 'mt-5' })}>
        {actionLabel}
        <ArrowRight className="size-4" />
      </Link>
    </div>
  )
}
