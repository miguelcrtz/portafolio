import { Code2, Database, Layers, Server, Wrench, type LucideIcon } from 'lucide-react'
import { Badge, Container, Section, SectionHeader } from '../components/ui'
import { technologyCategories } from '../data/technologies'
import { useLanguage } from '../hooks/useLanguage'
import type { TechCategoryId } from '../types/portfolio'

const categoryIcons: Record<TechCategoryId, LucideIcon> = {
  development: Code2,
  databases: Database,
  practices: Wrench,
  infrastructure: Server,
  other: Layers,
}

export function Technologies() {
  const { language, t } = useLanguage()

  return (
    <Section id="tecnologias" surface="primary" aria-labelledby="technologies-heading">
      <Container>
        <SectionHeader
          id="technologies-heading"
          title={t.sections.technologies.title}
          subtitle={t.sections.technologies.subtitle}
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {technologyCategories.map((category) => {
            const Icon = categoryIcons[category.id]
            return (
              <article
                key={category.id}
                className="flex flex-col rounded-2xl border border-border-subtle bg-bg-secondary/60 p-6 transition-colors hover:border-brand-accent/40"
              >
                <div className="flex items-center gap-3 border-b border-border-subtle pb-4">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-bg-primary text-brand-dark shadow-2xs">
                    <Icon className="h-4 w-4 text-brand-accent" aria-hidden="true" />
                  </span>
                  <h3 className="text-base font-semibold text-brand-dark">
                    {t.sections.technologies.categories[category.id]}
                  </h3>
                </div>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {category.items.map((item) => {
                    const label = typeof item === 'string' ? item : item[language]
                    return (
                      <li key={label}>
                        <Badge variant="outline">{label}</Badge>
                      </li>
                    )
                  })}
                </ul>
              </article>
            )
          })}
        </div>
      </Container>
    </Section>
  )
}
