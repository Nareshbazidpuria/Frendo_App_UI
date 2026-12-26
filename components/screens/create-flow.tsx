'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Check,
  Coffee,
  Compass,
  Flower2,
  GraduationCap,
  Heart,
  HeartHandshake,
  House,
  Laugh,
  MessageCircle,
  Plus,
  Rocket,
  Sparkles,
  WandSparkles,
  X,
  type LucideIcon,
} from 'lucide-react'
import {
  AVATAR_OPTIONS,
  CONVERSATION_STYLES,
  GENERIC_REPLIES,
  PERSONALITY_OPTIONS,
  RELATIONSHIP_OPTIONS,
  STYLE_DESCRIPTIONS,
  type Character,
} from '@/lib/frendo-data'
import { useFrendo } from '@/lib/frendo-store'
import { actionStyles } from '@/lib/action-styles'
import { cn } from '@/lib/utils'
import { OnlineDot } from '@/components/frendo/ui'

const STEPS = [
  {
    id: 'relationship',
    label: 'Relationship',
    title: 'Who are they to you?',
    subtitle: 'Every great connection starts with a role. Pick the one that feels right.',
  },
  {
    id: 'identity',
    label: 'Identity',
    title: 'Give them a face and a name',
    subtitle: 'The first details that make them feel real.',
  },
  {
    id: 'personality',
    label: 'Personality',
    title: 'What makes them, them?',
    subtitle: 'Choose up to four traits that shape how they show up for you.',
  },
  {
    id: 'backstory',
    label: 'Backstory',
    title: 'Write the beginning of your story',
    subtitle: 'How did you meet? What should they know about you?',
  },
  {
    id: 'style',
    label: 'Conversation style',
    title: 'How should they talk to you?',
    subtitle: 'Set the tone of every conversation before the first hello.',
  },
  {
    id: 'preview',
    label: 'Preview',
    title: 'Meet your creation',
    subtitle: 'One last look before they come to life.',
  },
]

const RELATIONSHIP_ICONS: Record<string, LucideIcon> = {
  'best-friend': HeartHandshake,
  girlfriend: Heart,
  boyfriend: Heart,
  teacher: GraduationCap,
  mentor: Compass,
  family: House,
  custom: Sparkles,
}

const STYLE_ICONS: Record<string, LucideIcon> = {
  casual: Coffee,
  emotional: Heart,
  professional: Briefcase,
  funny: Laugh,
  romantic: Flower2,
  motivational: Rocket,
}

const GENDERS = ['Woman', 'Man', 'Non-binary', 'Prefer not to say']

const BACKSTORY_SPARKS = [
  'We met in a tiny bookshop on a rainy evening.',
  'We’ve been best friends since childhood.',
  'You’re my mentor at work — and my toughest critic.',
  'We met on a long train ride and talked for hours.',
]

const fieldClass =
  'h-12 w-full rounded-2xl border border-line bg-surface px-4 text-[15px] text-foreground outline-none transition-colors placeholder:text-muted-foreground/80 focus:border-primary/60 focus:ring-2 focus:ring-primary/20'

export function CreateFlow() {
  const router = useRouter()
  const { signedIn, createCharacter, openSignUp } = useFrendo()

  const [step, setStep] = useState(0)
  const [relationship, setRelationship] = useState<string | null>(null)
  const [customRelationship, setCustomRelationship] = useState('')
  const [name, setName] = useState('')
  const [age, setAge] = useState('')
  const [gender, setGender] = useState<string | null>(null)
  const [avatar, setAvatar] = useState(AVATAR_OPTIONS[0].image)
  const [traits, setTraits] = useState<string[]>([])
  const [customTrait, setCustomTrait] = useState('')
  const [backstory, setBackstory] = useState('')
  const [style, setStyle] = useState<string | null>(null)
  const [created, setCreated] = useState<Character | null>(null)

  const canContinue = (() => {
    switch (step) {
      case 0:
        return (
          relationship !== null &&
          (relationship !== 'custom' || customRelationship.trim().length > 0)
        )
      case 1:
        return name.trim().length > 0
      case 2:
        return traits.length > 0
      case 4:
        return style !== null
      default:
        return true
    }
  })()

  function toggleTrait(trait: string) {
    setTraits((current) => {
      if (current.includes(trait)) return current.filter((item) => item !== trait)
      if (current.length >= 4) return current
      return [...current, trait]
    })
  }

  function addCustomTrait() {
    const value = customTrait.trim()
    if (!value || traits.length >= 4 || traits.includes(value)) return
    setTraits((current) => [...current, value])
    setCustomTrait('')
  }

  function addSpark(text: string) {
    setBackstory((current) => (current.trim() ? `${current.trim()} ${text}` : text).slice(0, 600))
  }

  function buildCharacter(): Character {
    const option = RELATIONSHIP_OPTIONS.find((item) => item.id === relationship)
    const relationshipLabel =
      relationship === 'custom' && customRelationship.trim()
        ? customRelationship.trim()
        : option?.relationship ?? 'Custom companion'
    const styleId = style ?? 'casual'
    const styleLabel =
      CONVERSATION_STYLES.find((item) => item.id === styleId)?.label ?? 'Casual'
    const finalTraits = traits.length > 0 ? traits : ['Caring']
    const finalName = name.trim() || 'Nova'
    const stamp = Date.now()

    return {
      id: `custom-${stamp}`,
      name: finalName,
      relationship: relationshipLabel,
      category: 'custom',
      tagline: `${finalTraits.slice(0, 2).join(' and ')} — and unmistakably yours.`,
      tags: finalTraits,
      bio: `${styleLabel} conversations, ${finalTraits[0].toLowerCase()} energy, and a story shaped entirely by you.`,
      backstory:
        backstory.trim() ||
        'Your story together is still being written — and every chapter starts with a hello.',
      communication: STYLE_DESCRIPTIONS[styleId],
      voice: `Warm and natural — tuned to a ${styleLabel.toLowerCase()} rhythm.`,
      interests: ['Your world', 'Shared memories', 'Late-night talks'],
      match: 'Made by you',
      online: true,
      image: avatar,
      memory: 'This is only the beginning of your story together.',
      messages: [
        {
          id: `custom-msg-${stamp}`,
          from: 'character',
          text: `Hi, I’m ${finalName}. I’m really glad you’re here.`,
          time: 'Just now',
        },
      ],
      replies: GENERIC_REPLIES,
      lastActive: 'Now',
      created: true,
    }
  }

  function finalize() {
    const character = buildCharacter()
    createCharacter(character)
    setCreated(character)
  }

  function handleCreate() {
    if (!signedIn) {
      openSignUp({
        mode: 'signup',
        context: 'create',
        title: 'Create unlimited companions',
        message: `Create your free account to bring ${name.trim() || 'them'} to life and keep every character you design.`,
        onAuthed: finalize,
      })
      return
    }
    finalize()
  }

  function handleClose() {
    if (step > 0) {
      setStep((current) => current - 1)
      return
    }
    if (typeof window !== 'undefined' && window.history.length > 1) {
      router.back()
    } else {
      router.push('/home')
    }
  }

  function resetFlow() {
    setStep(0)
    setRelationship(null)
    setCustomRelationship('')
    setName('')
    setAge('')
    setGender(null)
    setAvatar(AVATAR_OPTIONS[0].image)
    setTraits([])
    setCustomTrait('')
    setBackstory('')
    setStyle(null)
    setCreated(null)
  }

  if (created) {
    return (
      <div className="screen-enter h-full overflow-y-auto no-scrollbar">
        <div className="safe-top flex min-h-full flex-col px-5 pb-[max(env(safe-area-inset-bottom),24px)]">
          <div className="flex justify-end pt-2">
            <button
              type="button"
              aria-label="Finish and open my characters"
              onClick={() => router.push('/chats')}
              className={actionStyles({ variant: 'glass', size: 'iconSm' })}
            >
              <X className="size-[18px]" />
            </button>
          </div>

          <div className="flex flex-1 flex-col items-center justify-center py-4 text-center">
            <span className="pop-enter relative flex size-20 items-center justify-center rounded-full btn-gradient text-primary-foreground">
              <span
                aria-hidden="true"
                className="glow-breathe absolute inset-0 -z-10 rounded-full bg-primary/50 blur-2xl"
              />
              <Check className="size-9" strokeWidth={2.6} />
            </span>
            <p className="mt-7 text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
              Character created
            </p>
            <h1 className="mt-2 font-display text-[28px] font-semibold leading-[1.12] tracking-[-0.02em] text-balance">
              {created.name} is ready to meet you
            </h1>
            <p className="mt-2.5 max-w-[290px] text-sm leading-relaxed text-muted-foreground text-pretty">
              Your new companion is waiting. Say hello and see where the story goes.
            </p>

            <div className="pop-enter mt-6 flex w-full items-center gap-3 rounded-[24px] border border-line-strong bg-card/70 p-3 text-left">
              <span className="relative block size-14 shrink-0 overflow-hidden rounded-2xl border border-line">
                <Image
                  src={created.image}
                  alt=""
                  fill
                  sizes="56px"
                  className="object-cover object-[center_18%]"
                />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-display text-[17px] font-semibold tracking-tight">
                  {created.name}
                </span>
                <span className="mt-0.5 block truncate text-[12px] text-muted-foreground">
                  {created.relationship}
                </span>
              </span>
              <span className="flex shrink-0 items-center gap-2 pr-1">
                {created.tags.slice(0, 1).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-line bg-glass px-2.5 py-1 text-[11px] font-medium text-foreground/85"
                  >
                    {tag}
                  </span>
                ))}
                <OnlineDot className="ring-0" />
              </span>
            </div>

            <div className="mt-6 flex w-full flex-col gap-3">
              <Link
                href={`/chat/${created.id}`}
                className={actionStyles({ size: 'lg', className: 'w-full' })}
              >
                <MessageCircle className="size-[18px]" />
                Start chatting
              </Link>
              <Link
                href="/chats"
                className={actionStyles({ variant: 'glass', size: 'lg', className: 'w-full' })}
              >
                View my characters
              </Link>
              <button
                type="button"
                onClick={resetFlow}
                className={actionStyles({ variant: 'ghost', size: 'md', className: 'w-full' })}
              >
                Create another
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const preview = step === 5 ? buildCharacter() : null
  const styleLabel = CONVERSATION_STYLES.find((item) => item.id === style)?.label ?? ''
  const details = [age ? `${age} years old` : null, gender].filter(Boolean).join(' · ')

  return (
    <div className="flex h-full flex-col overflow-hidden bg-background">
      <header className="safe-top px-5">
        <div className="flex items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={handleClose}
            aria-label={step === 0 ? 'Close character creation' : 'Previous step'}
            className={actionStyles({ variant: 'glass', size: 'iconSm' })}
          >
            {step === 0 ? <X className="size-[18px]" /> : <ArrowLeft className="size-[18px]" />}
          </button>
          <span className="font-display text-[14px] font-semibold tracking-tight">
            Create companion
          </span>
          <span className="min-w-9 text-right text-[12px] font-medium tabular-nums text-muted-foreground">
            {step + 1}/{STEPS.length}
          </span>
        </div>
        <div
          className="mt-3 flex gap-1.5"
          role="progressbar"
          aria-label="Creation progress"
          aria-valuemin={1}
          aria-valuemax={STEPS.length}
          aria-valuenow={step + 1}
        >
          {STEPS.map((item, index) => (
            <span
              key={item.id}
              className={cn(
                'h-1 flex-1 rounded-full transition-colors duration-300',
                index <= step ? 'btn-gradient' : 'bg-glass-strong',
              )}
            />
          ))}
        </div>
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar px-5 pt-5">
        <div key={step} className="screen-enter pb-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
            Step {step + 1} · {STEPS[step].label}
          </p>
          <h1 className="mt-2 font-display text-[26px] font-semibold leading-[1.12] tracking-[-0.02em] text-balance">
            {STEPS[step].title}
          </h1>
          <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground text-pretty">
            {STEPS[step].subtitle}
          </p>

          <div className="mt-5">
            {step === 0 && (
              <>
                <div className="grid grid-cols-2 gap-2.5">
                  {RELATIONSHIP_OPTIONS.map((option) => {
                    const Icon = RELATIONSHIP_ICONS[option.id]
                    const selected = relationship === option.id
                    const isCustom = option.id === 'custom'
                    return (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setRelationship(option.id)}
                        className={cn(
                          'relative flex flex-col items-start gap-2 rounded-[22px] border p-3.5 text-left transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
                          isCustom && 'col-span-2 flex-row items-center gap-3',
                          selected
                            ? 'border-primary/60 bg-primary/10 ring-1 ring-primary/40'
                            : 'border-line bg-card/60 hover:bg-card',
                        )}
                      >
                        <span
                          className={cn(
                            'flex size-9 shrink-0 items-center justify-center rounded-xl',
                            selected
                              ? 'btn-gradient text-primary-foreground'
                              : 'bg-glass text-foreground/85',
                          )}
                        >
                          <Icon className="size-[18px]" />
                        </span>
                        <span className="block">
                          <span className="block font-display text-[14.5px] font-semibold leading-tight tracking-tight">
                            {option.label}
                          </span>
                          <span className="mt-0.5 block text-[11.5px] leading-snug text-muted-foreground">
                            {option.description}
                          </span>
                        </span>
                        {selected && (
                          <span className="btn-gradient absolute right-2.5 top-2.5 flex size-5 items-center justify-center rounded-full text-primary-foreground">
                            <Check className="size-3" strokeWidth={3} />
                          </span>
                        )}
                      </button>
                    )
                  })}
                </div>

                {relationship === 'custom' && (
                  <div className="pop-enter mt-3">
                    <label
                      htmlFor="custom-relationship"
                      className="mb-2 block text-xs font-medium uppercase tracking-wider text-muted-foreground"
                    >
                      Describe the relationship
                    </label>
                    <input
                      id="custom-relationship"
                      value={customRelationship}
                      onChange={(event) => setCustomRelationship(event.target.value.slice(0, 36))}
                      placeholder="e.g. My future self, a guardian AI, a co-founder…"
                      autoComplete="off"
                      className={fieldClass}
                    />
                  </div>
                )}
              </>
            )}

            {step === 1 && (
              <>
                <p className="text-[13px] font-medium text-foreground/90">Choose an avatar</p>
                <div className="mt-2.5 grid grid-cols-4 gap-2.5">
                  {AVATAR_OPTIONS.map((option) => {
                    const selected = avatar === option.image
                    return (
                      <button
                        key={option.id}
                        type="button"
                        aria-label={`Avatar: ${option.label}`}
                        aria-pressed={selected}
                        onClick={() => setAvatar(option.image)}
                        className={cn(
                          'relative aspect-[3/4] overflow-hidden rounded-[18px] border-2 bg-surface transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
                          selected
                            ? 'border-primary shadow-[0_0_0_3px_rgba(124,92,255,0.25)]'
                            : 'border-transparent opacity-85 hover:opacity-100',
                        )}
                      >
                        <Image
                          src={option.image}
                          alt=""
                          fill
                          sizes="90px"
                          className="object-cover object-[center_18%]"
                        />
                        {selected && (
                          <span className="btn-gradient absolute right-1.5 top-1.5 flex size-5 items-center justify-center rounded-full border border-background text-primary-foreground">
                            <Check className="size-3" strokeWidth={3} />
                          </span>
                        )}
                      </button>
                    )
                  })}
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="character-name"
                    className="mb-2 block text-xs font-medium uppercase tracking-wider text-muted-foreground"
                  >
                    Name
                  </label>
                  <input
                    id="character-name"
                    value={name}
                    onChange={(event) => setName(event.target.value.slice(0, 24))}
                    placeholder="Give them a name"
                    autoComplete="off"
                    className={fieldClass}
                  />
                </div>

                <div className="mt-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <label
                      htmlFor="character-age"
                      className="text-xs font-medium uppercase tracking-wider text-muted-foreground"
                    >
                      Age
                    </label>
                    <span className="text-[11px] text-muted-foreground">Optional</span>
                  </div>
                  <input
                    id="character-age"
                    value={age}
                    onChange={(event) =>
                      setAge(event.target.value.replace(/\D/g, '').slice(0, 2))
                    }
                    inputMode="numeric"
                    placeholder="27"
                    autoComplete="off"
                    className={cn(fieldClass, 'mt-2 w-28 text-center tabular-nums')}
                  />
                </div>

                <div className="mt-4">
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Gender <span className="normal-case tracking-normal text-muted-foreground/80">· optional</span>
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {GENDERS.map((option) => {
                      const selected = gender === option
                      return (
                        <button
                          key={option}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => setGender(selected ? null : option)}
                          className={cn(
                            'h-10 rounded-full border px-4 text-[13px] font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
                            selected
                              ? 'border-primary/60 bg-primary/15 text-foreground'
                              : 'border-line bg-surface text-foreground/80 hover:bg-glass',
                          )}
                        >
                          {option}
                        </button>
                      )
                    })}
                  </div>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[13px] font-medium text-foreground/90">Pick up to four traits</p>
                  <span className="text-[11.5px] tabular-nums text-muted-foreground">
                    {traits.length}/4
                  </span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {PERSONALITY_OPTIONS.map((trait) => {
                    const selected = traits.includes(trait)
                    const full = traits.length >= 4 && !selected
                    return (
                      <button
                        key={trait}
                        type="button"
                        aria-pressed={selected}
                        disabled={full}
                        onClick={() => toggleTrait(trait)}
                        className={cn(
                          'flex h-10 items-center gap-1.5 rounded-full border px-4 text-[13px] font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-35',
                          selected
                            ? 'border-primary/60 bg-primary/15 text-foreground'
                            : 'border-line bg-surface text-foreground/80 hover:bg-glass',
                        )}
                      >
                        {selected && (
                          <Check className="size-3.5 text-accent" strokeWidth={2.6} />
                        )}
                        {trait}
                      </button>
                    )
                  })}
                  {traits
                    .filter((trait) => !PERSONALITY_OPTIONS.includes(trait))
                    .map((trait) => (
                      <button
                        key={trait}
                        type="button"
                        aria-pressed
                        onClick={() => toggleTrait(trait)}
                        className="flex h-10 items-center gap-1.5 rounded-full border border-primary/60 bg-primary/15 px-4 text-[13px] font-medium text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                      >
                        <Check className="size-3.5 text-accent" strokeWidth={2.6} />
                        {trait}
                        <X className="size-3.5 text-muted-foreground" />
                      </button>
                    ))}
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="custom-trait"
                    className="mb-2 block text-xs font-medium uppercase tracking-wider text-muted-foreground"
                  >
                    Custom personality
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="custom-trait"
                      value={customTrait}
                      onChange={(event) => setCustomTrait(event.target.value.slice(0, 20))}
                      onKeyDown={(event) => {
                        if (
                          event.key === 'Enter' &&
                          !event.nativeEvent.isComposing &&
                          event.keyCode !== 229
                        ) {
                          event.preventDefault()
                          addCustomTrait()
                        }
                      }}
                      disabled={traits.length >= 4}
                      placeholder={
                        traits.length >= 4 ? 'Four traits selected' : 'e.g. Adventurous, Witty…'
                      }
                      autoComplete="off"
                      className={cn(fieldClass, 'min-w-0 flex-1 disabled:opacity-50')}
                    />
                    <button
                      type="button"
                      onClick={addCustomTrait}
                      disabled={!customTrait.trim() || traits.length >= 4}
                      aria-label="Add custom trait"
                      className={actionStyles({
                        variant: 'glass',
                        size: 'iconLg',
                        className: 'size-12 shrink-0 rounded-2xl',
                      })}
                    >
                      <Plus className="size-5" />
                    </button>
                  </div>
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <label htmlFor="backstory" className="sr-only">
                  Character backstory
                </label>
                <textarea
                  id="backstory"
                  value={backstory}
                  onChange={(event) => setBackstory(event.target.value.slice(0, 600))}
                  placeholder="Tell Frendo's story. How did you meet? What is your relationship? What should this character know about you?"
                  className="min-h-[176px] w-full resize-none rounded-[24px] border border-line bg-surface px-4 py-3.5 text-[15px] leading-relaxed text-foreground outline-none transition-colors placeholder:text-muted-foreground/75 focus:border-primary/60 focus:ring-2 focus:ring-primary/20"
                />
                <div className="mt-1.5 flex justify-end">
                  <span className="text-[11px] tabular-nums text-muted-foreground">
                    {backstory.length}/600
                  </span>
                </div>

                <div className="mt-4">
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Need a spark?
                  </p>
                  <div className="mt-2.5 flex flex-col items-start gap-2">
                    {BACKSTORY_SPARKS.map((spark) => (
                      <button
                        key={spark}
                        type="button"
                        onClick={() => addSpark(spark)}
                        className="flex items-start gap-2 rounded-2xl border border-line bg-glass px-3.5 py-2.5 text-left text-[12.5px] leading-snug text-foreground/85 outline-none transition-colors hover:bg-glass-strong focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                      >
                        <Sparkles className="mt-0.5 size-3.5 shrink-0 text-accent" />
                        {spark}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            {step === 4 && (
              <div className="flex flex-col gap-2.5">
                {CONVERSATION_STYLES.map((option) => {
                  const Icon = STYLE_ICONS[option.id]
                  const selected = style === option.id
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setStyle(option.id)}
                      className={cn(
                        'flex items-center gap-3.5 rounded-[20px] border p-3.5 text-left transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
                        selected
                          ? 'border-primary/60 bg-primary/10 ring-1 ring-primary/40'
                          : 'border-line bg-card/60 hover:bg-card',
                      )}
                    >
                      <span
                        className={cn(
                          'flex size-10 shrink-0 items-center justify-center rounded-xl',
                          selected
                            ? 'btn-gradient text-primary-foreground'
                            : 'bg-glass text-foreground/85',
                        )}
                      >
                        <Icon className="size-[18px]" />
                      </span>
                      <span className="flex-1">
                        <span className="block font-display text-[15px] font-semibold leading-tight tracking-tight">
                          {option.label}
                        </span>
                        <span className="mt-0.5 block text-[12px] leading-snug text-muted-foreground">
                          {option.description}
                        </span>
                      </span>
                      <span
                        className={cn(
                          'flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors',
                          selected
                            ? 'border-primary bg-primary text-primary-foreground'
                            : 'border-line-strong',
                        )}
                      >
                        {selected && <Check className="size-3" strokeWidth={3} />}
                      </span>
                    </button>
                  )
                })}
              </div>
            )}

            {step === 5 && preview && (
              <>
                <div className="pop-enter overflow-hidden rounded-[30px] border border-line-strong bg-card/70">
                  <div className="relative h-[236px]">
                    <Image
                      src={avatar}
                      alt=""
                      fill
                      sizes="398px"
                      className="object-cover object-[center_16%]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/25 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                      <div className="min-w-0">
                        <p className="truncate text-[10.5px] font-semibold uppercase tracking-[0.18em] text-accent">
                          {preview.relationship}
                        </p>
                        <h2 className="mt-1 truncate font-display text-[28px] font-semibold leading-none tracking-tight">
                          {preview.name}
                        </h2>
                      </div>
                      <span className="flex shrink-0 items-center gap-1 rounded-full border border-line-strong bg-background/60 px-2.5 py-1 text-[10.5px] font-medium backdrop-blur-md">
                        <Sparkles className="size-3 text-accent" />
                        Made by you
                      </span>
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-[13.5px] leading-relaxed text-foreground/85 text-pretty">
                      {preview.bio}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {preview.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-line bg-glass px-3 py-1.5 text-xs font-medium text-foreground/85"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <dl className="mt-4 flex flex-col gap-3 border-t border-line pt-4">
                      <div className="flex gap-3">
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                          <MessageCircle className="size-4" />
                        </span>
                        <div className="min-w-0">
                          <dt className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                            {styleLabel} style
                          </dt>
                          <dd className="mt-0.5 text-[13px] leading-relaxed text-foreground/85">
                            {preview.communication}
                          </dd>
                        </div>
                      </div>
                      <div className="flex gap-3">
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
                          <WandSparkles className="size-4" />
                        </span>
                        <div className="min-w-0">
                          <dt className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                            Backstory
                          </dt>
                          <dd className="mt-0.5 line-clamp-4 text-[13px] leading-relaxed text-foreground/85">
                            {preview.backstory}
                          </dd>
                        </div>
                      </div>
                      {details && (
                        <div className="flex gap-3">
                          <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-glass text-foreground/85">
                            <Heart className="size-4" />
                          </span>
                          <div className="min-w-0">
                            <dt className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                              Details
                            </dt>
                            <dd className="mt-0.5 text-[13px] leading-relaxed text-foreground/85">
                              {details}
                            </dd>
                          </div>
                        </div>
                      )}
                    </dl>
                  </div>
                </div>

                {!signedIn && (
                  <div className="mt-4 flex items-start gap-2.5 rounded-[20px] border border-line bg-glass px-3.5 py-3">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/20 text-accent">
                      <Sparkles className="size-4" />
                    </span>
                    <p className="text-[12.5px] leading-snug text-muted-foreground">
                      <span className="font-medium text-foreground/90">
                        Designing as a guest.
                      </span>{' '}
                      Create a free account when you&apos;re ready to bring{' '}
                      {name.trim() || 'them'} to life.
                    </p>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      <footer className="border-t border-line/70 bg-background/90 px-5 pt-3 pb-[max(env(safe-area-inset-bottom),16px)] backdrop-blur-xl">
        {step === 0 ? (
          <button
            type="button"
            disabled={!canContinue}
            onClick={() => setStep(1)}
            className={actionStyles({ size: 'lg', className: 'w-full' })}
          >
            Continue
            <ArrowRight className="size-[18px]" />
          </button>
        ) : step < 5 ? (
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setStep((current) => Math.max(0, current - 1))}
              className={actionStyles({ variant: 'glass', size: 'lg' })}
            >
              Back
            </button>
            <button
              type="button"
              disabled={!canContinue}
              onClick={() => setStep((current) => Math.min(5, current + 1))}
              className={actionStyles({ size: 'lg', className: 'flex-1' })}
            >
              Continue
              <ArrowRight className="size-[18px]" />
            </button>
          </div>
        ) : (
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setStep(4)}
              className={actionStyles({ variant: 'glass', size: 'lg' })}
            >
              Edit
            </button>
            <button
              type="button"
              onClick={handleCreate}
              className={actionStyles({ size: 'lg', className: 'flex-1' })}
            >
              <Sparkles className="size-[18px]" />
              Create Character
            </button>
          </div>
        )}
      </footer>
    </div>
  )
}
