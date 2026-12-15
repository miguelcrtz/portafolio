import type { ReactNode } from 'react'

type BadgeVariant = 'neutral' | 'accent' | 'outline'

interface BadgeProps {
  children: ReactNode
  variant?: BadgeVariant
  className?: string
}

const variantClasses: Record<BadgeVariant, string> = {
  neutral: 'bg-bg-secondary text-brand-dark border border-border-subtle',
  accent: 'bg-brand-accent/10 text-brand-dark border border-brand-accent/25',
  outline: 'bg-bg-primary text-text-muted-accessible border border-border-subtle',
}

export function Badge({
  children,
  variant = 'neutral',
  className = '',
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium tracking-wide ${variantClasses[variant]} ${className}`.trim()}
    >
      {children}
    </span>
  )
}
