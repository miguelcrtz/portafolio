import { Languages } from 'lucide-react'
import { Badge, Container, Section, SectionHeader } from '../components/ui'
import { spokenLanguagesData } from '../data/education'
import { profileData } from '../data/profile'
import { useLanguage } from '../hooks/useLanguage'

export function About() {
  const { language, t } = useLanguage()

  return (
    <Section id="sobre-mi" surface="secondary" aria-labelledby="about-heading">
      <Container>
        <SectionHeader
          id="about-heading"
          title={t.sections.about.title}
          subtitle={t.sections.about.subtitle}
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="rounded-2xl border border-border-subtle bg-bg-primary p-6 shadow-2xs sm:p-8 lg:col-span-8">
            <p className="text-base leading-relaxed text-text-primary sm:text-[1.0625rem]">
              {profileData.aboutSummary[language]}
            </p>
          </div>

          <aside
            aria-labelledby="languages-heading"
            className="rounded-2xl border border-border-subtle bg-bg-primary p-6 shadow-2xs lg:col-span-4"
          >
            <div className="flex items-center gap-2.5 border-b border-border-subtle pb-3.5">
              <Languages className="h-4 w-4 text-brand-accent" aria-hidden="true" />
              <h3 id="languages-heading" className="text-base font-semibold text-brand-dark">
                {t.sections.about.languagesTitle}
              </h3>
            </div>

            <ul className="mt-4 space-y-3">
              {spokenLanguagesData.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between text-sm"
                >
                  <span className="font-medium text-text-primary">
                    {item.name[language]}
                  </span>
                  <Badge variant="neutral">{item.level[language]}</Badge>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Container>
    </Section>
  )
}
