import { Briefcase, Calendar } from 'lucide-react'
import { Badge, Container, Section, SectionHeader } from '../components/ui'
import { experienceData } from '../data/experience'
import { useLanguage } from '../hooks/useLanguage'

export function Experience() {
  const { language, t } = useLanguage()

  return (
    <Section id="experiencia" surface="secondary" aria-labelledby="experience-heading">
      <Container>
        <SectionHeader
          id="experience-heading"
          title={t.sections.experience.title}
          subtitle={t.sections.experience.subtitle}
        />

        <ol className="relative mt-10 space-y-6 border-l border-border-subtle pl-6 sm:pl-8">
          {experienceData.map((item, index) => (
            <li key={item.id} className="relative">
              <span
                aria-hidden="true"
                className={`absolute -left-[1.9375rem] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 sm:-left-[2.4375rem] ${
                  index === 0
                    ? 'border-brand-accent bg-brand-accent'
                    : 'border-brand-accent bg-bg-primary'
                }`}
              />

              <article className="rounded-2xl border border-border-subtle bg-bg-primary p-6 shadow-2xs transition-colors hover:border-brand-accent/40">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-bold text-brand-dark">
                      {item.role[language]}
                    </h3>
                    <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-brand-accent">
                      <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {typeof item.company === 'string'
                          ? item.company
                          : item.company[language]}
                      </span>
                    </p>
                  </div>

                  <Badge variant="neutral">
                    <Calendar className="h-3 w-3 text-brand-accent" aria-hidden="true" />
                    <span>{item.period[language]}</span>
                  </Badge>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-text-muted-accessible">
                  {item.summary[language]}
                </p>

                {item.responsibilities[language].length > 0 && (
                  <ul className="mt-4 list-disc space-y-1.5 border-t border-border-subtle pt-4 pl-5 text-sm text-text-muted-accessible">
                    {item.responsibilities[language].map((resp) => (
                      <li key={resp}>{resp}</li>
                    ))}
                  </ul>
                )}
              </article>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  )
}
