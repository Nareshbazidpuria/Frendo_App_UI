'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import {
  ArrowRight,
  Clock,
  Compass,
  Flame,
  GraduationCap,
  Heart,
  House,
  Search,
  Sparkles,
  Users,
  WandSparkles,
  X,
  type LucideIcon,
} from 'lucide-react'
import {
  CATEGORIES,
  FEATURED_IDS,
  TRENDING_IDS,
  type CategoryId,
  type Character,
} from '@/lib/frendo-data'
import { useFrendo } from '@/lib/frendo-store'
import { actionStyles } from '@/lib/action-styles'
import { cn } from '@/lib/utils'
import { OnlineDot } from '@/components/frendo/ui'

const CATEGORY_ICONS: Record<CategoryId, LucideIcon> = {
  friends: Users,
  romance: Heart,
  learning: GraduationCap,
  mentors: Compass,
  family: House,
  fantasy: Sparkles,
  custom: WandSparkles,
}

const pillClass =
  'rounded-full border border-line-strong bg-background/55 px-2.5 py-1 text-[10.5px] font-medium backdrop-blur-md'

export function ExploreScreen() {
  const {
    signedIn,
    allCharacters,
    getCharacter,
    recentlyViewed,
    openSignUp,
  } = useFrendo()

  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<CategoryId | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!loading) return
    const timer = window.setTimeout(() => setLoading(false), 420)
    return () => window.clearTimeout(timer)
  }, [loading])

  const featured = FEATURED_IDS.map((id) => getCharacter(id)).filter(
    (character): character is Character => Boolean(character),
  )
  const trending = TRENDING_IDS.map((id) => getCharacter(id)).filter(
    (character): character is Character => Boolean(character),
  )
  const recent = recentlyViewed
    .map((id) => getCharacter(id))
    .filter((character): character is Character => Boolean(character))

  const trimmedQuery = query.trim().toLowerCase()

  const searchResults = useMemo(() => {
    if (!trimmedQuery) return []
    return allCharacters.filter((character) =>
      [character.name, character.relationship, character.tagline, ...character.tags]
        .join(' ')
        .toLowerCase()
        .includes(trimmedQuery),
    )
  }, [allCharacters, trimmedQuery])

  const categoryResults = useMemo(() => {
    if (!category) return []
    return allCharacters.filter((character) => character.category === category)
  }, [allCharacters, category])

  function selectCategory(next: CategoryId | null) {
    setCategory(next)
    setQuery('')
    if (next) setLoading(true)
  }

  const showingSearch = trimmedQuery.length > 0
  const showingDefault = !showingSearch && !category
  const selectedCategory = CATEGORIES.find((item) => item.id === category)

  return (
    <div className="h-full overflow-y-auto no-scrollbar">
      <div className="safe-top px-5 pb-32">
        <header className="flex items-start justify-between gap-4 pt-2">
          <div>
            <p className="text-[12.5px] font-medium text-muted-foreground">
              {signedIn ? 'Good evening, Alex' : 'Guest preview'}
            </p>
            <h1 className="mt-0.5 font-display text-[27px] font-semibold leading-tight tracking-[-0.02em]">
              Discover
            </h1>
            <p className="mt-1 text-[13px] leading-snug text-muted-foreground">
              {signedIn
                ? 'Who do you want to talk to today?'
                : 'Preview the people waiting inside Frendo.'}
            </p>
          </div>
          {!signedIn && (
            <span className="mt-1 flex shrink-0 items-center gap-1.5 rounded-full border border-line bg-glass px-3 py-1.5 text-[11px] font-medium text-foreground/85 backdrop-blur-md">
              <Sparkles className="size-3.5 text-accent" />
              Guest
            </span>
          )}
        </header>

        <div role="search" className="relative mt-4">
          <label htmlFor="explore-search" className="sr-only">
            Search characters
          </label>
          <Search className="pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-muted-foreground" />
          <input
            id="explore-search"
            type="text"
            inputMode="search"
            enterKeyHint="search"
            autoComplete="off"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setCategory(null)
            }}
            placeholder="Find your kind of connection..."
            className="h-12 w-full rounded-2xl border border-line bg-surface pl-11 pr-11 text-[15px] text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/60 focus:ring-2 focus:ring-primary/20"
          />
          {query.length > 0 && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setQuery('')}
              className="absolute right-3 top-1/2 flex size-7 -translate-y-1/2 items-center justify-center rounded-full bg-glass text-muted-foreground transition-colors hover:text-foreground"
            >
              <X className="size-4" />
            </button>
          )}
        </div>

        {!signedIn && !showingSearch && (
          <div className="mt-3 flex items-center gap-3 rounded-2xl border border-line bg-glass px-3.5 py-3 backdrop-blur-md">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/20 text-accent">
              <Sparkles className="size-4" />
            </span>
            <p className="flex-1 text-[12px] leading-snug text-muted-foreground">
              Explore freely. Every character preview includes{' '}
              <span className="font-medium text-foreground">3 free messages</span>.
            </p>
            <button
              type="button"
              onClick={() =>
                openSignUp({
                  mode: 'signup',
                  context: 'general',
                  title: 'Unlock your whole world',
                  message: 'Create your free account to chat without limits, call your companions and design characters of your own.',
                })
              }
              className="shrink-0 rounded-full text-[12px] font-semibold text-foreground underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Join free
            </button>
          </div>
        )}

        {showingDefault && (
          <>
            <section aria-labelledby="explore-featured-heading" className="mt-6">
              <div className="flex items-end justify-between gap-4">
                <h2
                  id="explore-featured-heading"
                  className="font-display text-[17px] font-semibold tracking-tight"
                >
                  Featured companions
                </h2>
                <span className="pb-0.5 text-[11.5px] text-muted-foreground">Swipe to explore</span>
              </div>
              <div className="-mx-5 mt-3 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-5 pb-1 no-scrollbar">
                {featured.map((character) => (
                  <Link
                    key={character.id}
                    href={`/character/${character.id}`}
                    aria-label={`Meet ${character.name}, ${character.relationship}`}
                    className="group relative h-[318px] w-[250px] shrink-0 snap-start overflow-hidden rounded-[30px] border border-line-strong bg-card outline-none transition-transform active:scale-[0.99] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    <Image
                      src={character.image}
                      alt=""
                      fill
                      sizes="250px"
                      className="object-cover object-[center_18%] transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/35 to-transparent" />
                    <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-3.5">
                      <span className={pillClass}>{character.relationship}</span>
                      <span className={cn(pillClass, 'flex shrink-0 items-center gap-1')}>
                        <Sparkles className="size-3 text-accent" />
                        {character.match}
                      </span>
                    </div>
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <div className="flex items-center gap-2">
                        <h3 className="font-display text-[25px] font-semibold leading-none tracking-tight">
                          {character.name}
                        </h3>
                        {character.online && <OnlineDot className="ring-0" />}
                      </div>
                      <p className="mt-2 line-clamp-2 text-[12.5px] leading-relaxed text-foreground/80">
                        {character.tagline}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {character.tags.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-line bg-glass px-2.5 py-1 text-[10.5px] font-medium text-foreground/85 backdrop-blur-md"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            <section aria-labelledby="explore-trending-heading" className="mt-7">
              <h2
                id="explore-trending-heading"
                className="font-display text-[17px] font-semibold tracking-tight"
              >
                Trending now
              </h2>
              <div className="-mx-5 mt-3 flex gap-3 overflow-x-auto px-5 pb-1 no-scrollbar">
                {trending.map((character) => (
                  <Link
                    key={character.id}
                    href={`/character/${character.id}`}
                    aria-label={`Open ${character.name}'s profile`}
                    className="group w-[136px] shrink-0 rounded-[22px] outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    <div className="relative h-[138px] overflow-hidden rounded-[22px] border border-line bg-card">
                      <Image
                        src={character.image}
                        alt=""
                        fill
                        sizes="140px"
                        className="object-cover object-[center_18%] transition-transform duration-700 group-hover:scale-[1.05]"
                      />
                      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-background/80 to-transparent" />
                      <span className="absolute left-2.5 top-2.5 flex items-center gap-1 rounded-full border border-line bg-background/55 px-2 py-1 text-[10px] font-medium backdrop-blur-md">
                        <Flame className="size-3 text-accent" />
                        Trending
                      </span>
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-2 px-0.5">
                      <p className="font-display text-[14px] font-semibold tracking-tight">
                        {character.name}
                      </p>
                      {character.online && <OnlineDot className="ring-0" />}
                    </div>
                    <p className="mt-0.5 truncate px-0.5 text-[11.5px] text-muted-foreground">
                      {character.relationship}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          </>
        )}

        <section aria-labelledby="explore-categories-heading" className="mt-7">
          <h2
            id="explore-categories-heading"
            className="font-display text-[16px] font-semibold tracking-tight"
          >
            Explore by category
          </h2>
          <div className="-mx-5 mt-3 flex gap-2 overflow-x-auto px-5 pb-1 no-scrollbar">
            <button
              type="button"
              aria-pressed={category === null}
              onClick={() => selectCategory(null)}
              className={cn(
                'h-10 shrink-0 rounded-full border px-4 text-[13px] font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
                category === null
                  ? 'border-transparent bg-foreground text-background'
                  : 'border-line bg-glass text-foreground/80 hover:bg-glass-strong',
              )}
            >
              All
            </button>
            {CATEGORIES.map((item) => {
              const Icon = CATEGORY_ICONS[item.id]
              const active = category === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => selectCategory(item.id)}
                  className={cn(
                    'flex h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-[13px] font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
                    active
                      ? 'border-transparent bg-foreground text-background'
                      : 'border-line bg-glass text-foreground/80 hover:bg-glass-strong',
                  )}
                >
                  <Icon className="size-4" />
                  {item.label}
                </button>
              )
            })}
          </div>
        </section>

        {showingSearch && (
          <section aria-labelledby="explore-results-heading" className="mt-7">
            <div className="flex items-end justify-between gap-2">
              <h2
                id="explore-results-heading"
                className="font-display text-[17px] font-semibold tracking-tight text-balance"
              >
                Results for &ldquo;{query.trim()}&rdquo;
              </h2>
              <span className="shrink-0 pb-0.5 text-[11.5px] text-muted-foreground">
                {searchResults.length} {searchResults.length === 1 ? 'person' : 'people'}
              </span>
            </div>
            {searchResults.length > 0 ? (
              <div className="mt-3 grid grid-cols-2 gap-3.5">
                {searchResults.map((character) => (
                  <CharacterGridCard key={character.id} character={character} />
                ))}
              </div>
            ) : (
              <div className="mt-3 flex flex-col items-center rounded-[28px] border border-line bg-card/60 px-6 py-8 text-center">
                <span className="flex size-12 items-center justify-center rounded-2xl border border-line bg-glass text-accent">
                  <Search className="size-5" />
                </span>
                <h3 className="mt-3.5 font-display text-[17px] font-semibold">
                  No one by that name — yet
                </h3>
                <p className="mt-1.5 max-w-[250px] text-[13px] leading-relaxed text-muted-foreground">
                  Try a different name or feeling. Or imagine them yourself and bring them to life.
                </p>
                <Link href="/create" className={actionStyles({ size: 'md', className: 'mt-4' })}>
                  Create a character
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            )}
          </section>
        )}

        {category && !showingSearch && (
          <section aria-labelledby="explore-category-heading" className="mt-7">
            <div className="flex items-end justify-between gap-2">
              <h2
                id="explore-category-heading"
                className="font-display text-[17px] font-semibold tracking-tight"
              >
                {selectedCategory?.label} connections
              </h2>
              {!loading && category !== 'custom' && (
                <span className="shrink-0 pb-0.5 text-[11.5px] text-muted-foreground">
                  {categoryResults.length} {categoryResults.length === 1 ? 'person' : 'people'}
                </span>
              )}
            </div>

            {loading ? (
              <div aria-hidden="true" className="mt-3 grid grid-cols-2 gap-3.5">
                {[0, 1, 2, 3].map((item) => (
                  <div key={item} className="overflow-hidden rounded-[26px] border border-line bg-card/60">
                    <div className="skeleton aspect-[4/5] w-full" />
                    <div className="p-3">
                      <div className="skeleton h-4 w-2/3 rounded-full" />
                      <div className="skeleton mt-2 h-3 w-full rounded-full" />
                      <div className="skeleton mt-1.5 h-3 w-4/5 rounded-full" />
                    </div>
                  </div>
                ))}
                <span className="sr-only">Loading characters…</span>
              </div>
            ) : category === 'custom' && categoryResults.length === 0 ? (
              <CustomPrompt signedIn={signedIn} />
            ) : categoryResults.length > 0 ? (
              <div className="mt-3 grid grid-cols-2 gap-3.5">
                {categoryResults.map((character) => (
                  <CharacterGridCard key={character.id} character={character} />
                ))}
              </div>
            ) : (
              <div className="mt-3 rounded-[26px] border border-line bg-card/60 px-6 py-8 text-center">
                <p className="font-display text-[16px] font-semibold">No one here just yet</p>
                <p className="mx-auto mt-1.5 max-w-[250px] text-[13px] leading-relaxed text-muted-foreground">
                  Try another category, or design the first companion of this kind.
                </p>
              </div>
            )}
          </section>
        )}

        {showingDefault && (
          <>
            <section aria-labelledby="explore-recommended-heading" className="mt-7">
              <h2
                id="explore-recommended-heading"
                className="font-display text-[17px] font-semibold tracking-tight"
              >
                Recommended for you
              </h2>
              <div className="mt-3 grid grid-cols-2 gap-3.5">
                {allCharacters.slice(0, 8).map((character) => (
                  <CharacterGridCard key={character.id} character={character} />
                ))}
              </div>
            </section>

            {recent.length > 0 && (
              <section aria-labelledby="explore-recent-heading" className="mt-7">
                <h2
                  id="explore-recent-heading"
                  className="flex items-center gap-2 font-display text-[16px] font-semibold tracking-tight"
                >
                  <Clock className="size-4 text-muted-foreground" />
                  Recently viewed
                </h2>
                <div className="-mx-5 mt-3 flex gap-2.5 overflow-x-auto px-5 pb-1 no-scrollbar">
                  {recent.map((character) => (
                    <Link
                      key={character.id}
                      href={`/character/${character.id}`}
                      className="flex shrink-0 items-center gap-2.5 rounded-2xl border border-line bg-card/60 p-2 pr-4 outline-none transition-colors hover:bg-card focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    >
                      <span className="relative block size-10 overflow-hidden rounded-full border border-line-strong">
                        <Image
                          src={character.image}
                          alt=""
                          fill
                          sizes="40px"
                          className="object-cover object-[center_20%]"
                        />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[13px] font-medium leading-tight">
                          {character.name}
                        </span>
                        <span className="mt-0.5 block max-w-[110px] truncate text-[11px] text-muted-foreground">
                          {character.relationship}
                        </span>
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </div>
    </div>
  )
}

function CharacterGridCard({ character }: { character: Character }) {
  return (
    <Link
      href={`/character/${character.id}`}
      aria-label={`Meet ${character.name}, ${character.relationship}`}
      className="group flex flex-col overflow-hidden rounded-[26px] border border-line bg-card/70 outline-none transition-transform active:scale-[0.99] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-surface">
        <Image
          src={character.image}
          alt=""
          fill
          sizes="(max-width: 430px) 45vw, 200px"
          className="object-cover object-[center_18%] transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-background/85 to-transparent" />
        <span className="absolute left-2.5 top-2.5 max-w-[calc(100%-36px)] truncate rounded-full border border-line-strong bg-background/55 px-2.5 py-1 text-[10px] font-medium backdrop-blur-md">
          {character.relationship}
        </span>
        {character.online && <OnlineDot className="absolute right-3 top-3" />}
      </div>
      <div className="flex flex-1 flex-col p-3">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="truncate font-display text-[16px] font-semibold tracking-tight">
            {character.name}
          </h3>
          <span className="shrink-0 text-[10.5px] font-medium text-accent">{character.match}</span>
        </div>
        <p className="mt-1 line-clamp-2 text-[12px] leading-snug text-muted-foreground">
          {character.tagline}
        </p>
      </div>
    </Link>
  )
}

function CustomPrompt({ signedIn }: { signedIn: boolean }) {
  return (
    <div className="mt-3 flex flex-col items-center rounded-[28px] border border-line bg-card/60 px-6 py-8 text-center">
      <span className="btn-gradient flex size-14 items-center justify-center rounded-2xl text-primary-foreground">
        <WandSparkles className="size-6" />
      </span>
      <h3 className="mt-4 font-display text-[19px] font-semibold tracking-tight text-balance">
        Make someone no one else has
      </h3>
      <p className="mt-1.5 max-w-[260px] text-[13px] leading-relaxed text-muted-foreground text-pretty">
        Choose their personality, write their story and give them a way of talking that feels like
        home.
      </p>
      <Link href="/create" className={actionStyles({ size: 'md', className: 'mt-5' })}>
        Create a character
        <ArrowRight className="size-4" />
      </Link>
      {!signedIn && (
        <p className="mt-3 text-[11.5px] text-muted-foreground">
          Design one as a guest, then bring them to life with a free account.
        </p>
      )}
    </div>
  )
}
