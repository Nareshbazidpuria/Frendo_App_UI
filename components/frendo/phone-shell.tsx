'use client'

import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'
import { useFrendo } from '@/lib/frendo-store'
import { BottomNav } from './bottom-nav'
import { SignUpSheet } from './sign-up-sheet'
import { Splash } from './splash'
import { StatusBar } from './status-bar'
import { ToastHost } from './toast'
import { VoiceCallOverlay } from './voice-call-overlay'

const NAV_ROUTES = ['/home', '/explore', '/chats', '/profile']
const AUTH_ROUTES = ['/signup', '/login', '/forgot-password']

export function PhoneShell({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const { signUp, activeCallId } = useFrendo()
  const showNav = NAV_ROUTES.includes(pathname)
  const showSheet = Boolean(signUp) && !AUTH_ROUTES.includes(pathname)
  const overlayOpen = showSheet || Boolean(activeCallId)

  return (
    <div className="relative min-h-dvh w-full overflow-hidden bg-background font-sans text-foreground md:flex md:items-center md:justify-center md:p-6">
      <div aria-hidden="true" className="frame-ambient pointer-events-none absolute inset-0 hidden md:block" />

      <div className="relative z-10 mx-auto h-dvh w-full max-w-[430px] overflow-hidden bg-background md:h-[min(900px,calc(100dvh-3rem))] md:rounded-[3.25rem] md:border md:border-line-strong md:shadow-[0_50px_120px_-24px_rgba(0,0,0,0.9),0_0_90px_-30px_rgba(124,92,255,0.55)] md:ring-1 md:ring-line">
        <StatusBar />
        <div className="h-full min-h-0" inert={overlayOpen ? true : undefined}>
          {children}
        </div>
        {showNav && <BottomNav inert={overlayOpen} />}
        {showSheet && <SignUpSheet />}
        <VoiceCallOverlay />
        <ToastHost />
      </div>
      <Splash />
    </div>
  )
}
