'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowUp,
  Lock,
  MessageCircle,
  Mic,
  Paperclip,
  Phone,
  Sparkles,
  X,
} from 'lucide-react'
import {
  GENERIC_REPLIES,
  formatDuration,
  formatMessageTime,
  type ChatMessage,
} from '@/lib/frendo-data'
import { useFrendo } from '@/lib/frendo-store'
import { actionStyles } from '@/lib/action-styles'
import { cn } from '@/lib/utils'
import { OnlineDot, TypingDots, Waveform } from '@/components/frendo/ui'

const VOICE_BARS = [40, 85, 55, 95, 62, 44, 78, 50, 88, 58]

export function ChatScreen({ id }: { id: string }) {
  const router = useRouter()
  const {
    signedIn,
    getCharacter,
    messagesByChar,
    appendMessage,
    addToChats,
    messagesLeft,
    decrementMessagesLeft,
    startCall,
    openSignUp,
    showToast,
  } = useFrendo()

  const character = getCharacter(id)
  const messages = messagesByChar[id] ?? []

  const [draft, setDraft] = useState('')
  const [typing, setTyping] = useState(false)
  const [recording, setRecording] = useState(false)
  const [recordSeconds, setRecordSeconds] = useState(0)
  const replyIndexRef = useRef(0)
  const replyTimerRef = useRef<number | null>(null)
  const scrollRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const node = scrollRef.current
    if (!node) return
    node.scrollTo({ top: node.scrollHeight, behavior: 'smooth' })
  }, [messages.length, typing])

  useEffect(() => {
    return () => {
      if (replyTimerRef.current) window.clearTimeout(replyTimerRef.current)
    }
  }, [])

  useEffect(() => {
    if (!recording) return
    const interval = window.setInterval(() => setRecordSeconds((value) => value + 1), 1000)
    return () => window.clearInterval(interval)
  }, [recording])

  if (!character) {
    return (
      <div className="safe-top flex h-full flex-col items-center justify-center px-6 text-center">
        <span className="flex size-14 items-center justify-center rounded-2xl border border-line bg-card text-accent">
          <MessageCircle className="size-6" />
        </span>
        <h1 className="mt-4 font-display text-xl font-semibold tracking-tight">
          This chat has gone quiet
        </h1>
        <p className="mt-2 max-w-[260px] text-sm leading-relaxed text-muted-foreground">
          This companion isn&apos;t available right now. Head back and start a new conversation.
        </p>
        <div className="mt-5 flex gap-2.5">
          <Link href="/chats" className={actionStyles({})}>
            Back to chats
          </Link>
          <Link href="/explore" className={actionStyles({ variant: 'glass' })}>
            Explore
          </Link>
        </div>
      </div>
    )
  }

  const lockedOut = !signedIn && messagesLeft <= 0

  function goBack() {
    if (typeof window !== 'undefined' && window.history.length > 1) {
      router.back()
    } else {
      router.push('/chats')
    }
  }

  function sendMessage(text: string, kind: 'text' | 'voice' = 'text') {
    if (!character) return
    const trimmed = text.trim()
    if (!trimmed) return
    if (!signedIn && messagesLeft <= 0) return

    addToChats(character.id)
    appendMessage(character.id, {
      from: 'user',
      kind,
      text: trimmed,
      time: formatMessageTime(),
    })
    if (!signedIn) decrementMessagesLeft()
    setDraft('')
    setRecording(false)
    setRecordSeconds(0)

    const replies = character.replies.length > 0 ? character.replies : GENERIC_REPLIES
    const reply = replies[replyIndexRef.current % replies.length]
    const delay = 1300 + (replyIndexRef.current % 3) * 180
    replyIndexRef.current += 1

    setTyping(true)
    if (replyTimerRef.current) window.clearTimeout(replyTimerRef.current)
    replyTimerRef.current = window.setTimeout(() => {
      setTyping(false)
      appendMessage(character.id, {
        from: 'character',
        text: reply,
        time: formatMessageTime(),
      })
    }, delay)
  }

  function requestSignUp() {
    openSignUp({
      mode: 'signup',
      context: 'messages',
      title: 'Keep the conversation going',
      message:
        'Create your free account to continue connecting with your companions — and never lose your place.',
    })
  }

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-background">
      <header className="safe-top relative z-20 border-b border-line/60 bg-background/85 backdrop-blur-xl">
        <div className="flex items-center gap-2 px-3 py-2.5">
          <button
            type="button"
            onClick={goBack}
            aria-label="Go back"
            className={actionStyles({
              variant: 'ghost',
              size: 'icon',
              className: 'size-10 shrink-0',
            })}
          >
            <ArrowLeft className="size-5" />
          </button>

          <Link
            href={`/character/${character.id}`}
            aria-label={`View ${character.name}'s profile`}
            className="flex min-w-0 flex-1 items-center gap-2.5 rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <span className="relative block size-10 shrink-0 overflow-hidden rounded-full border border-line-strong bg-surface">
              <Image
                src={character.image}
                alt=""
                fill
                sizes="40px"
                className="object-cover object-[center_18%]"
              />
              {character.online && <OnlineDot className="absolute bottom-0 right-0" />}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate font-display text-[15.5px] font-semibold leading-tight tracking-tight">
                {character.name}
              </span>
              <span className="mt-0.5 flex items-center gap-1.5 text-[11.5px]">
                <span className="truncate text-muted-foreground">{character.relationship}</span>
                {character.online && (
                  <>
                    <span className="size-1 shrink-0 rounded-full bg-muted-foreground/60" />
                    <span className="shrink-0 text-online">Online</span>
                  </>
                )}
              </span>
            </span>
          </Link>

          <button
            type="button"
            onClick={() => startCall(character.id)}
            aria-label={`Call ${character.name}`}
            className={actionStyles({
              variant: 'glass',
              size: 'icon',
              className: 'size-10 shrink-0',
            })}
          >
            <Phone className="size-[18px]" />
          </button>
        </div>
      </header>

      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 no-scrollbar">
        <div className="flex flex-col gap-3">
          <div className="flex flex-col items-center gap-2.5">
            <span className="rounded-full border border-line bg-glass px-3 py-1 text-[10.5px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
              Today
            </span>

            {!signedIn && (
              <span className="flex items-center gap-1.5 rounded-full border border-line bg-glass px-3 py-1.5 text-[11.5px] font-medium text-foreground/85 backdrop-blur-md">
                <Sparkles className="size-3.5 text-accent" />
                {messagesLeft > 0
                  ? `Guest preview · ${messagesLeft} free ${messagesLeft === 1 ? 'message' : 'messages'} left`
                  : 'Guest preview · free messages used'}
              </span>
            )}

            <div className="flex w-full max-w-[320px] items-start gap-2 rounded-2xl border border-line bg-glass px-3 py-2 text-left backdrop-blur-md">
              <Sparkles className="mt-0.5 size-3.5 shrink-0 text-accent" />
              <p className="text-[11.5px] leading-snug text-muted-foreground">
                <span className="font-medium text-foreground/85">You both remember</span> ·{' '}
                {character.memory}
              </p>
            </div>
          </div>

          {messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}

          {typing && (
            <div className="flex flex-col items-start">
              <div className="rounded-[20px] rounded-bl-[6px] border border-line bg-surface px-4 py-3.5">
                <TypingDots />
              </div>
              <span className="sr-only">{character.name} is typing…</span>
            </div>
          )}

          {lockedOut && !typing && (
            <div className="pop-enter mt-1 rounded-[26px] border border-line-strong bg-card/85 p-4 text-center backdrop-blur-md">
              <span className="btn-gradient mx-auto flex size-11 items-center justify-center rounded-2xl text-primary-foreground">
                <Lock className="size-5" />
              </span>
              <h2 className="mt-3 font-display text-[17px] font-semibold leading-tight tracking-tight text-balance">
                Your next conversation is waiting.
              </h2>
              <p className="mx-auto mt-1.5 max-w-[260px] text-[12.5px] leading-relaxed text-muted-foreground text-pretty">
                Create your free account to continue connecting with your companions.
              </p>
              <button
                type="button"
                onClick={requestSignUp}
                className={actionStyles({ size: 'md', className: 'mt-4 w-full' })}
              >
                Create free account
              </button>
              <button
                type="button"
                onClick={() => router.push('/explore')}
                className={actionStyles({ variant: 'ghost', size: 'sm', className: 'mt-1.5 w-full' })}
              >
                Explore more characters
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="composer-safe border-t border-line/70 bg-background/90 px-3 pt-2.5 backdrop-blur-xl">
        {lockedOut ? (
          <button
            type="button"
            onClick={requestSignUp}
            className="flex h-[52px] w-full items-center justify-center gap-2 rounded-2xl border border-line-strong bg-glass px-4 text-[13.5px] font-medium text-foreground outline-none transition-colors hover:bg-glass-strong focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <Lock className="size-4 text-accent" />
            Sign up to keep chatting with {character.name}
          </button>
        ) : recording ? (
          <div className="flex items-center gap-2.5 rounded-[24px] border border-destructive/40 bg-surface px-3 py-2">
            <span className="relative flex size-2.5 shrink-0 items-center justify-center">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-destructive opacity-60" />
              <span className="relative inline-flex size-2.5 rounded-full bg-destructive" />
            </span>
            <span className="w-9 shrink-0 font-display text-[13px] font-medium tabular-nums">
              {formatDuration(recordSeconds)}
            </span>
            <Waveform
              active
              bars={12}
              className="h-6 min-w-0 flex-1"
              barClassName="bg-foreground/70"
            />
            <button
              type="button"
              aria-label="Cancel recording"
              onClick={() => {
                setRecording(false)
                setRecordSeconds(0)
              }}
              className="flex size-9 shrink-0 items-center justify-center rounded-full bg-glass text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
            >
              <X className="size-4" />
            </button>
            <button
              type="button"
              aria-label="Send voice note"
              onClick={() => sendMessage(formatDuration(Math.max(1, recordSeconds)), 'voice')}
              className="btn-gradient flex size-9 shrink-0 items-center justify-center rounded-full text-primary-foreground transition-transform outline-none active:scale-95 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <ArrowUp className="size-4" strokeWidth={2.4} />
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Add an attachment"
              onClick={() => showToast('Photo attachments are coming soon.')}
              className={actionStyles({
                variant: 'ghost',
                size: 'icon',
                className: 'shrink-0 text-muted-foreground',
              })}
            >
              <Paperclip className="size-5" />
            </button>

            <div className="flex h-12 min-w-0 flex-1 items-center rounded-[24px] border border-line bg-surface pl-4 pr-1.5 transition-colors focus-within:border-line-strong">
              <label htmlFor="chat-message" className="sr-only">
                Message {character.name}
              </label>
              <input
                id="chat-message"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                onKeyDown={(event) => {
                  if (
                    event.key === 'Enter' &&
                    !event.nativeEvent.isComposing &&
                    event.keyCode !== 229
                  ) {
                    event.preventDefault()
                    sendMessage(draft)
                  }
                }}
                placeholder={`Message ${character.name}…`}
                autoComplete="off"
                enterKeyHint="send"
                className="min-w-0 flex-1 bg-transparent text-[15px] text-foreground outline-none placeholder:text-muted-foreground"
              />
              {draft.trim().length > 0 ? (
                <button
                  type="button"
                  aria-label="Send message"
                  onClick={() => sendMessage(draft)}
                  className="btn-gradient flex size-9 shrink-0 items-center justify-center rounded-full text-primary-foreground outline-none transition-transform active:scale-95 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <ArrowUp className="size-[18px]" strokeWidth={2.4} />
                </button>
              ) : (
                <button
                  type="button"
                  aria-label="Record a voice note"
                  onClick={() => {
                    setRecording(true)
                    setRecordSeconds(0)
                  }}
                  className="flex size-10 shrink-0 items-center justify-center rounded-full text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Mic className="size-[19px]" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function MessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.from === 'user'
  return (
    <div className={cn('flex flex-col', isUser ? 'items-end' : 'items-start')}>
      <div
        className={cn(
          'max-w-[80%] px-4 py-2.5 text-[14.5px] leading-relaxed',
          isUser
            ? 'bubble-user rounded-[20px] rounded-br-[6px] text-primary-foreground'
            : 'rounded-[20px] rounded-bl-[6px] border border-line bg-surface text-foreground',
        )}
      >
        {message.kind === 'voice' ? (
          <span className="flex items-center gap-2.5">
            <span aria-hidden="true" className="flex h-5 items-center gap-[2.5px]">
              {VOICE_BARS.map((height, index) => (
                <span
                  key={index}
                  className="w-[2.5px] rounded-full bg-current opacity-80"
                  style={{ height: `${height}%` }}
                />
              ))}
            </span>
            <span className="text-[13.5px] font-medium tabular-nums">
              Voice note · {message.text}
            </span>
          </span>
        ) : (
          message.text
        )}
      </div>
      <span className="mt-1 px-1.5 text-[10.5px] text-muted-foreground/80">{message.time}</span>
    </div>
  )
}
