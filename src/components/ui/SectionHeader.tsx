interface SectionHeaderProps {
  id?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeader({
  id,
  title,
  subtitle,
  align = 'left',
  className = '',
}: SectionHeaderProps) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left'

  return (
    <div className={`max-w-2xl ${alignment} ${className}`.trim()}>
      <div
        className={`mb-3 h-1 w-10 rounded-full bg-brand-accent ${
          align === 'center' ? 'mx-auto' : ''
        }`}
        aria-hidden="true"
      />
      <h2
        id={id}
        className="text-2xl font-bold tracking-tight text-brand-dark sm:text-3xl"
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-text-muted-accessible sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  )
}
