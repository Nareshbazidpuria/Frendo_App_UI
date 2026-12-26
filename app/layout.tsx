import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Manrope, Sora } from 'next/font/google'
import { FrendoProvider } from '@/lib/frendo-store'
import { PhoneShell } from '@/components/frendo/phone-shell'
import './globals.css'

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
})

const sora = Sora({
  subsets: ['latin'],
  variable: '--font-sora',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Frendo — Your AI. Your Connection. Your World.',
  description:
    'Meet someone who gets you. Create your own AI companions — a best friend, soulmate, mentor, or anyone you can imagine. Explore Frendo’s interactive mobile experience.',
  applicationName: 'Frendo',
  generator: 'v0.app',
  keywords: ['AI companion', 'AI friend', 'AI chat', 'Frendo', 'AI characters'],
  openGraph: {
    title: 'Frendo — Your AI. Your Connection. Your World.',
    description:
      'Meet someone who gets you. Create your own AI companions — a best friend, soulmate, mentor, or anyone you can imagine.',
    siteName: 'Frendo',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Frendo — Your AI. Your Connection. Your World.',
    description:
      'Meet someone who gets you. Create your own AI companions — a best friend, soulmate, mentor, or anyone you can imagine.',
  },
  appleWebApp: {
    capable: true,
    title: 'Frendo',
    statusBarStyle: 'black-translucent',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  colorScheme: 'dark',
  themeColor: '#090b14',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body
        className={`${manrope.variable} ${sora.variable} bg-background font-sans text-foreground antialiased`}
      >
        <FrendoProvider>
          <PhoneShell>{children}</PhoneShell>
        </FrendoProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
