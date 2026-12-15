import { Award, CheckCircle2, Clock, GraduationCap } from 'lucide-react'
import { Badge, Container, Section, SectionHeader } from '../components/ui'
import { certificationsData, educationData } from '../data/education'
import { useLanguage } from '../hooks/useLanguage'

export function Education() {
  const { language, t } = useLanguage()
  const ed = t.sections.education

  const completedCerts = certificationsData.filter((c) => c.status === 'completed')
  const inProgressCerts = certificationsData.filter((c) => c.status === 'in_progress')

  return (
    <Section id="formacion" surface="primary" aria-labelledby="education-heading">
      <Container>
        <SectionHeader
          id="education-heading"
          title={ed.title}
          subtitle={ed.subtitle}
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Formación académica */}
          <div className="rounded-2xl border border-border-subtle bg-bg-secondary/50 p-6 lg:col-span-6">
            <div className="flex items-center gap-2.5 border-b border-border-subtle pb-4">
              <GraduationCap className="h-5 w-5 text-brand-accent" aria-hidden="true" />
              <h3 className="text-lg font-bold text-brand-dark">{ed.academicTitle}</h3>
            </div>

            <ul className="mt-5 space-y-4">
              {educationData.map((item) => (
                <li
                  key={item.id}
                  className="rounded-xl border border-border-subtle bg-bg-primary p-4 shadow-2xs"
                >
                  <h4 className="text-sm font-bold text-brand-dark sm:text-base">
                    {item.degree[language]}
                  </h4>
                  <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-xs text-text-muted-accessible">
                    <span className="font-medium text-brand-accent">{item.institution}</span>
                    <span>{item.period[language]}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Certificaciones y formación complementaria */}
          <div className="rounded-2xl border border-border-subtle bg-bg-secondary/50 p-6 lg:col-span-6">
            <div className="flex items-center gap-2.5 border-b border-border-subtle pb-4">
              <Award className="h-5 w-5 text-brand-accent" aria-hidden="true" />
              <h3 className="text-lg font-bold text-brand-dark">{ed.certificationsTitle}</h3>
            </div>

            <div className="mt-5 space-y-6">
              <div>
                <div className="mb-3 flex items-center gap-2">
                  <Badge variant="accent">
                    <CheckCircle2 className="h-3 w-3 text-brand-accent" aria-hidden="true" />
                    <span>{ed.completedLabel}</span>
                  </Badge>
                </div>
                <ul className="space-y-2.5">
                  {completedCerts.map((cert) => (
                    <li
                      key={cert.id}
                      className="flex items-start gap-2.5 rounded-xl border border-border-subtle bg-bg-primary p-3.5 text-sm font-medium text-brand-dark shadow-2xs"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent"
                        aria-hidden="true"
                      />
                      <span>{cert.name}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="mb-3 flex items-center gap-2">
                  <Badge variant="neutral">
                    <Clock className="h-3 w-3 text-text-secondary" aria-hidden="true" />
                    <span>{ed.inProgressLabel}</span>
                  </Badge>
                </div>
                <ul className="space-y-2.5">
                  {inProgressCerts.map((cert) => (
                    <li
                      key={cert.id}
                      className="flex items-start gap-2.5 rounded-xl border border-border-subtle bg-bg-primary/80 p-3.5 text-sm text-text-muted-accessible"
                    >
                      <Clock
                        className="mt-0.5 h-4 w-4 shrink-0 text-text-secondary"
                        aria-hidden="true"
                      />
                      <span>{cert.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}
