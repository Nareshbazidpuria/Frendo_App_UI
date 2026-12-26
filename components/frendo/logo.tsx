import { cn } from '@/lib/utils'

export function FrendoGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
      className={cn('size-6', className)}
    >
      <circle cx="9" cy="12" r="4.75" />
      <circle cx="15" cy="12" r="4.75" />
      <circle cx="12" cy="12" r="1.35" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function LogoMark({
  className,
  glyphClassName,
}: {
  className?: string
  glyphClassName?: string
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'btn-gradient inline-flex size-10 items-center justify-center rounded-[14px] text-primary-foreground',
        className,
      )}
    >
      <FrendoGlyph className={glyphClassName} />
    </span>
  )
}

export function FrendoLogo({
  className,
  markClassName,
  glyphClassName,
  wordClassName,
}: {
  className?: string
  markClassName?: string
  glyphClassName?: string
  wordClassName?: string
}) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <LogoMark className={markClassName} glyphClassName={glyphClassName} />
      <span
        className={cn(
          'font-display text-[22px] font-semibold tracking-tight text-foreground',
          wordClassName,
        )}
      >
        Frendo
      </span>
    </span>
  )
}
