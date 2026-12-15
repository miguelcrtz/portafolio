import { Code2, Database, Layers, Server, type LucideIcon } from 'lucide-react'
import { Badge, Container, Section, SectionHeader } from '../components/ui'
import { technologyCategories } from '../data/technologies'
import { useLanguage } from '../hooks/useLanguage'
import type { TechCategoryId } from '../types/portfolio'

const categoryIcons: Record<TechCategoryId, LucideIcon> = {
  core: Code2,
  complementary: Layers,
  databasesTools: Database,
  infrastructure: Server,
}

export function Technologies() {
  const { language, t } = useLanguage()
  const coreCategory = technologyCategories.find((category) => category.featured)
  const secondaryCategories = technologyCategories.filter((category) => !category.featured)

  return (
    <Section id="tecnologias" surface="primary" aria-labelledby="technologies-heading">
      <Container>
        <SectionHeader
          id="technologies-heading"
          title={t.sections.technologies.title}
          subtitle={t.sections.technologies.subtitle}
        />

        {coreCategory && (
          <article className="mt-10 rounded-2xl border border-brand-accent/35 bg-bg-secondary/80 p-6 shadow-2xs sm:p-7">
            <div className="flex items-center gap-3 border-b border-border-subtle pb-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-bg-primary text-brand-dark shadow-2xs">
                <Code2 className="h-5 w-5 text-brand-accent" aria-hidden="true" />
              </span>
              <h3 className="text-lg font-bold text-brand-dark">
                {t.sections.technologies.categories[coreCategory.id]}
              </h3>
            </div>

            <ul className="mt-5 flex flex-wrap gap-2.5">
              {coreCategory.items.map((item) => {
                const label = typeof item === 'string' ? item : item[language]
                return (
                  <li key={label}>
                    <Badge variant="accent" className="px-3.5 py-1.5 text-sm font-semibold">
                      {label}
                    </Badge>
                  </li>
                )
              })}
            </ul>
          </article>
        )}

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {secondaryCategories.map((category) => {
            const Icon = categoryIcons[category.id]
            return (
              <article
                key={category.id}
                className="flex flex-col rounded-2xl border border-border-subtle bg-bg-secondary/45 p-5 transition-colors hover:border-brand-accent/40"
              >
                <div className="flex items-center gap-2.5 border-b border-border-subtle pb-3.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-bg-primary text-brand-dark shadow-2xs">
                    <Icon className="h-4 w-4 text-brand-accent" aria-hidden="true" />
                  </span>
                  <h3 className="text-sm font-semibold text-brand-dark">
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
