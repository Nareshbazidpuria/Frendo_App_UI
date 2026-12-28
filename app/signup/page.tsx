import type { Metadata } from 'next'
import { AuthScreen } from '@/components/frendo/auth-screen'

export const metadata: Metadata = {
  title: 'Create account — Frendo',
  description:
    'Create your free Frendo account and meet AI companions who get you — a best friend, mentor, or anyone you can imagine.',
}

export default async function SignUpPage({
  searchParams,
}: {
  searchParams: Promise<{ redirect?: string }>
}) {
  const { redirect } = await searchParams
  return <AuthScreen mode="signup" redirect={redirect} />
}
