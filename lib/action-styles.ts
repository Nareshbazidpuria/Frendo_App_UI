import { cn } from '@/lib/utils'

type ActionVariant = 'primary' | 'glass' | 'soft' | 'ghost' | 'danger' | 'dangerSolid'
type ActionSize = 'sm' | 'md' | 'lg' | 'icon' | 'iconSm' | 'iconLg'

const base =
  'inline-flex shrink-0 items-center justify-center font-medium outline-none select-none transition-[transform,background-color,box-shadow,color,border-color,opacity,filter] duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-40 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background'

const variants: Record<ActionVariant, string> = {
  primary: 'btn-gradient text-primary-foreground font-semibold hover:brightness-110',
  glass:
    'border border-line-strong bg-glass text-foreground backdrop-blur-md hover:bg-glass-strong',
  soft: 'border border-line bg-secondary text-secondary-foreground hover:bg-surface',
  ghost: 'text-muted-foreground hover:bg-glass hover:text-foreground',
  danger: 'border border-destructive/25 bg-destructive/10 text-destructive hover:bg-destructive/15',
  dangerSolid: 'bg-destructive font-semibold text-destructive-foreground hover:brightness-110',
}

const sizes: Record<ActionSize, string> = {
  sm: 'h-9 gap-1.5 rounded-full px-4 text-[13px]',
  md: 'h-11 gap-2 rounded-2xl px-5 text-sm',
  lg: 'h-[54px] gap-2 rounded-2xl px-6 text-[15px]',
  icon: 'size-11 rounded-full',
  iconSm: 'size-9 rounded-full',
  iconLg: 'size-12 rounded-full',
}

export function actionStyles({
  variant = 'primary',
  size = 'md',
  className,
}: {
  variant?: ActionVariant
  size?: ActionSize
  className?: string
} = {}) {
  return cn(base, variants[variant], sizes[size], className)
}
