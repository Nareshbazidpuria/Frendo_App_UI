import type { Metadata } from 'next'
import { AuthScreen } from '@/components/frendo/auth-screen'

export const metadata: Metadata = {
  title: 'Sign in — Frendo',
  description: 'Sign in to Frendo and pick up right where you left off with your AI companions.',
}

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ redirect?: string }>
}) {
  const { redirect } = await searchParams
  return <AuthScreen mode="signin" redirect={redirect} />
}
