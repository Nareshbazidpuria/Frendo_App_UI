import type { Metadata } from 'next'
import { ForgotPasswordScreen } from '@/components/frendo/forgot-password-screen'

export const metadata: Metadata = {
  title: 'Reset password — Frendo',
  description:
    'Forgot your password? Verify a one-time code sent to your email and set a new password for your Frendo account.',
}

export default async function ForgotPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string }>
}) {
  const { email } = await searchParams
  const initialEmail = typeof email === 'string' ? email.slice(0, 254) : undefined
  return <ForgotPasswordScreen initialEmail={initialEmail} />
}
