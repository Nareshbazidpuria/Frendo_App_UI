'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Compass, House, MessageCircle, Plus, User } from 'lucide-react'
import { cn } from '@/lib/utils'

const items = [
  { href: '/home', label: 'Home', icon: House },
  { href: '/explore', label: 'Explore', icon: Compass },
  { href: '/chats', label: 'Chats', icon: MessageCircle },
  { href: '/profile', label: 'Profile', icon: User },
]

export function BottomNav({ inert = false }: { inert?: boolean }) {
  const pathname = usePathname()

  const renderItem = (item: (typeof items)[number]) => {
    const active = pathname === item.href
    const Icon = item.icon
    return (
      <Link
        key={item.href}
        href={item.href}
        aria-current={active ? 'page' : undefined}
        className="group flex w-14 flex-col items-center gap-1 rounded-2xl py-1 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
      >
        <span
          className={cn(
            'flex h-8 w-12 items-center justify-center rounded-full transition-colors duration-200',
            active
              ? 'bg-primary/20 text-foreground shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]'
              : 'text-muted-foreground group-hover:text-foreground',
          )}
        >
          <Icon className="size-[21px]" strokeWidth={active ? 2.2 : 1.8} />
        </span>
        <span
          className={cn(
            'text-[10.5px] font-medium leading-none',
            active ? 'text-foreground' : 'text-muted-foreground',
          )}
        >
          {item.label}
        </span>
      </Link>
    )
  }

  return (
    <div
      inert={inert ? true : undefined}
      className="nav-safe pointer-events-none absolute inset-x-0 bottom-0 z-40 px-4"
    >
      <nav
        aria-label="Primary"
        className="pointer-events-auto mx-auto flex h-[68px] max-w-[398px] items-center justify-around rounded-[26px] border border-line-strong bg-card/85 px-2 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.85)] backdrop-blur-2xl"
      >
        {items.slice(0, 2).map(renderItem)}
        <Link
          href="/create"
          aria-label="Create a character"
          className="group -mt-5 flex w-16 flex-col items-center gap-1 rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
        >
          <span className="btn-gradient flex size-[52px] items-center justify-center rounded-full text-primary-foreground ring-4 ring-card transition-transform duration-200 group-hover:brightness-110 group-active:scale-95">
            <Plus className="size-6" strokeWidth={2.4} />
          </span>
          <span className="text-[10.5px] font-medium leading-none text-foreground">Create</span>
        </Link>
        {items.slice(2).map(renderItem)}
      </nav>
    </div>
  )
}
