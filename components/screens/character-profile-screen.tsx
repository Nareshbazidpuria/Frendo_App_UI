'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import {
  ArrowLeft,
  ChevronRight,
  Heart,
  MessageCircle,
  Mic,
  Phone,
  Sparkles,
} from 'lucide-react'
import { actionStyles } from '@/lib/action-styles'
import { useFrendo } from '@/lib/frendo-store'
import type { ChatMessage } from '@/lib/frendo-data'
import { cn } from '@/lib/utils'

export function CharacterProfileScreen({ id }: { id: string }) {
  const router = useRouter()
  const {
    getCharacter,
    savedIds,
    toggleSaved,
    startCall,
    addRecentlyViewed,
    openSignUp,
    signedIn,
  } = useFrendo()

  const character = getCharacter(id)

  useEffect(() => {
    if (getCharacter(id)) addRecentlyViewed(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  if (!character) {
    return (
      <div className="safe-top flex h-full flex-col items-center justify-center px-6 text-center">
        <span className="flex size-14 items-center justify-center rounded-2xl border border-line bg-card text-accent">
          <Sparkles className="size-6" />
        </span>
        <h1 className="mt-4 font-display text-xl font-semibold tracking-tight">
          This companion isn&apos;t here
        </h1>
        <p className="mt-2 max-w-[260px] text-sm leading-relaxed text-muted-foreground">
          They may have moved on — or the link led somewhere new. Meet someone else in Explore.
        </p>
        <Link href="/explore" className={actionStyles({ className: 'mt-5' })}>
          Explore characters
        </Link>
      </div>
    )
  }

  const saved = signedIn && savedIds.includes(character.id)

  function goBack() {
    if (typeof window !== 'undefined' && window.history.length > 1) {
      router.back()
    } else {
      router.push('/explore')
    }
  }

  function handleStartChat() {
    if (!character) return
    if (!signedIn) {
      openSignUp({
        mode: 'signup',
        context: 'chat',
        title: 'Your next conversation is waiting.',
        message: 'Create your free account to continue connecting with your companions.',
        secondaryLabel: 'Preview a sample chat',
        onSecondary: () => router.push(`/chat/${character.id}`),
      })
      return
    }
    router.push(`/chat/${character.id}`)
  }

  return (
    <div className="relative h-full overflow-hidden bg-background">
      <div className="h-full overflow-y-auto no-scrollbar">
        <div className="relative h-[356px]">
          <Image
            src={character.image}
            alt={`Portrait of ${character.name}`}
            fill
            priority
            sizes="430px"
            className="object-cover object-[center_14%]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/55 via-background/5 to-background" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />

          <div className="safe-top absolute inset-x-0 top-0 z-20 px-4">
            <div className="flex items-center justify-between pt-3">
            <button
              type="button"
              onClick={goBack}
              aria-label="Go back"
              className={actionStyles({ variant: 'glass', size: 'icon', className: 'bg-background/45' })}
            >
              <ArrowLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => toggleSaved(character.id)}
              aria-label={saved ? `Remove ${character.name} from saved` : `Save ${character.name}`}
              aria-pressed={saved}
              className={cn(
                actionStyles({ variant: 'glass', size: 'icon', className: 'bg-background/45' }),
                saved && 'text-destructive',
              )}
            >
              <Heart className={cn('size-5', saved && 'fill-current')} />
            </button>
            </div>
          </div>
        </div>

        <div className="relative z-10 -mt-14 px-5">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
              {character.relationship}
            </span>
            <span className="size-1 rounded-full bg-muted-foreground/60" />
            <span className="flex items-center gap-1.5 text-[11.5px] font-medium text-muted-foreground">
              {character.online ? (
                <>
                  <span className="size-1.5 rounded-full bg-online" />
                  Online now
                </>
              ) : (
                'Away for now'
              )}
            </span>
            <span className="ml-auto flex items-center gap-1 rounded-full border border-line bg-glass px-2.5 py-1 text-[10.5px] font-medium text-foreground/85 backdrop-blur-md">
              <Sparkles className="size-3 text-accent" />
              {character.match}
            </span>
          </div>

          <h1 className="mt-2 font-display text-[34px] font-semibold leading-none tracking-[-0.03em]">
            {character.name}
          </h1>

          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {character.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-line bg-glass px-3 py-1.5 text-xs font-medium text-foreground/85"
              >
                {tag}
              </span>
            ))}
          </div>

          <p className="mt-4 text-[15px] leading-relaxed text-foreground/85 text-pretty">
            {character.bio}
          </p>

          <section aria-labelledby="profile-story-heading" className="mt-6">
            <h2
              id="profile-story-heading"
              className="font-display text-[16px] font-semibold tracking-tight"
            >
              Our story
            </h2>
            <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground text-pretty">
              {character.backstory}
            </p>
          </section>

          <section aria-labelledby="profile-talk-heading" className="mt-6">
            <h2
              id="profile-talk-heading"
              className="font-display text-[16px] font-semibold tracking-tight"
            >
              How {character.name} talks
            </h2>
            <div className="mt-2.5 rounded-[22px] border border-line bg-card/70 p-4">
              <div className="flex gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                  <MessageCircle className="size-[18px]" />
                </span>
                <p className="text-[13.5px] leading-relaxed text-foreground/85 text-pretty">
                  {character.communication}
                </p>
              </div>
              <div className="mt-3.5 flex gap-3 border-t border-line pt-3.5">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
                  <Mic className="size-[18px]" />
                </span>
                <p className="text-[13px] leading-relaxed text-muted-foreground text-pretty">
                  <span className="font-medium text-foreground/85">Voice</span> · {character.voice}
                </p>
              </div>
            </div>
          </section>

          <section aria-labelledby="profile-interests-heading" className="mt-6">
            <h2
              id="profile-interests-heading"
              className="font-display text-[16px] font-semibold tracking-tight"
            >
              Loves talking about
            </h2>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {character.interests.map((interest) => (
                <span
                  key={interest}
                  className="rounded-full border border-line-strong bg-surface px-3.5 py-2 text-[12.5px] font-medium text-foreground/85"
                >
                  {interest}
                </span>
              ))}
            </div>
          </section>

          <div className="mt-6 flex items-start gap-2.5 rounded-[20px] border border-line bg-glass px-3.5 py-3 backdrop-blur-md">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/20 text-accent">
              <Sparkles className="size-4" />
            </span>
            <p className="text-[12.5px] leading-snug text-muted-foreground">
              <span className="font-medium text-foreground/90">Shared memory</span> ·{' '}
              {character.memory}
            </p>
          </div>

          <section aria-labelledby="profile-preview-heading" className="mt-6">
            <div className="flex items-end justify-between gap-2">
              <h2
                id="profile-preview-heading"
                className="font-display text-[16px] font-semibold tracking-tight"
              >
                A glimpse of you two
              </h2>
              <span className="pb-0.5 text-[11px] text-muted-foreground">Preview</span>
            </div>
            <div className="mt-2.5 overflow-hidden rounded-[26px] border border-line bg-card/60">
              <div className="flex flex-col gap-2 p-4">
                {character.messages.slice(0, 4).map((message) => (
                  <PreviewBubble key={message.id} message={message} />
                ))}
              </div>
              <button
                type="button"
                onClick={handleStartChat}
                className="flex w-full items-center justify-center gap-1.5 border-t border-line bg-glass py-3 text-[12.5px] font-medium text-foreground/90 outline-none transition-colors hover:bg-glass-strong focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
              >
                Continue in chat
                <ChevronRight className="size-3.5" />
              </button>
            </div>
          </section>

          <div className="h-36" />
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 bg-gradient-to-t from-background via-background/95 to-transparent px-5 pb-[max(env(safe-area-inset-bottom),20px)] pt-8">
        <div className="pointer-events-auto flex gap-3">
          <button
            type="button"
            onClick={() => startCall(character.id)}
            aria-label={`Call ${character.name}`}
            className="flex h-[54px] w-[64px] flex-col items-center justify-center gap-0.5 rounded-2xl border border-line-strong bg-glass text-foreground backdrop-blur-md transition-colors outline-none hover:bg-glass-strong active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <Phone className="size-[18px]" />
            <span className="text-[10.5px] font-medium">Call</span>
          </button>
          <button
            type="button"
            onClick={handleStartChat}
            className={actionStyles({ size: 'lg', className: 'flex-1' })}
          >
            <MessageCircle className="size-[18px]" />
            Start Chatting
          </button>
        </div>
      </div>
    </div>
  )
}

function PreviewBubble({ message }: { message: ChatMessage }) {
  const isUser = message.from === 'user'
  return (
    <p
      className={cn(
        'max-w-[84%] px-3.5 py-2 text-[12.5px] leading-relaxed',
        isUser
          ? 'bubble-user self-end rounded-[16px] rounded-br-[5px] text-primary-foreground'
          : 'self-start rounded-[16px] rounded-bl-[5px] border border-line bg-surface text-foreground/90',
      )}
    >
      {message.kind === 'voice' ? `Voice note · ${message.text}` : message.text}
    </p>
  )
}
