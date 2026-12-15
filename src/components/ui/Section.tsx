import type { ReactNode } from 'react'

type SectionSurface = 'primary' | 'secondary'

interface SectionProps {
  id: string
  surface?: SectionSurface
  children: ReactNode
  className?: string
  'aria-labelledby'?: string
}

const surfaceClasses: Record<SectionSurface, string> = {
  primary: 'bg-bg-primary',
  secondary: 'bg-bg-secondary',
}

export function Section({
  id,
  surface = 'primary',
  children,
  className = '',
  'aria-labelledby': ariaLabelledBy,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={`py-16 sm:py-20 lg:py-24 ${surfaceClasses[surface]} ${className}`.trim()}
    >
      {children}
    </section>
  )
}
