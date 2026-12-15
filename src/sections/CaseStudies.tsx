import { ClipboardCheck, Info, Users } from 'lucide-react'
import { Badge, Container, Section, SectionHeader } from '../components/ui'
import { evaluationCaseStudy, mentoringCaseStudy } from '../data/caseStudies'
import { useLanguage } from '../hooks/useLanguage'

export function CaseStudies() {
  const { language, t } = useLanguage()
  const cs = t.sections.caseStudies

  return (
    <Section id="casos-estudio" surface="primary" aria-labelledby="case-studies-heading">
      <Container>
        <SectionHeader
          id="case-studies-heading"
          title={cs.title}
          subtitle={cs.subtitle}
        />

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {/* 1. Revisión funcional de sistema de inventario y abastecimiento */}
          <article className="flex flex-col rounded-xl border border-border-subtle bg-bg-secondary/40 p-5">
            <div className="flex items-center gap-2">
              <Badge variant="neutral">
                <ClipboardCheck className="h-3.5 w-3.5 text-brand-accent" aria-hidden="true" />
                <span>{cs.evaluationBadge}</span>
              </Badge>
            </div>

            <h3 className="mt-3 text-lg font-semibold text-brand-dark">
              {evaluationCaseStudy.title[language]}
            </h3>

            <p className="mt-2 text-xs leading-relaxed text-text-muted-accessible sm:text-sm">
              {evaluationCaseStudy.context[language]}
            </p>

            <div className="mt-4 space-y-3.5 border-t border-border-subtle pt-4 text-xs sm:text-sm">
              <div>
                <h4 className="font-semibold text-brand-dark">{cs.scopeLabel}</h4>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-text-muted-accessible">
                  {evaluationCaseStudy.scope[language].map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-brand-dark">{cs.methodologyLabel}</h4>
                <p className="mt-1 leading-relaxed text-text-muted-accessible">
                  {evaluationCaseStudy.methodology[language]}
                </p>
              </div>
            </div>

            <div className="mt-auto pt-4">
              <div className="flex items-start gap-2 rounded-lg border border-border-subtle bg-bg-primary p-3 text-xs leading-relaxed text-text-muted-accessible">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-dark" aria-hidden="true" />
                <p>
                  <span className="font-semibold text-brand-dark">{cs.disclaimerLabel}: </span>
                  {evaluationCaseStudy.disclaimer[language]}
                </p>
              </div>
            </div>
          </article>

          {/* 2. Mentoría técnica e infraestructura */}
          <article className="flex flex-col rounded-xl border border-border-subtle bg-bg-secondary/40 p-5">
            <div className="flex items-center gap-2">
              <Badge variant="neutral">
                <Users className="h-3.5 w-3.5 text-brand-accent" aria-hidden="true" />
                <span>{cs.mentoringBadge}</span>
              </Badge>
            </div>

            <h3 className="mt-3 text-lg font-semibold text-brand-dark">
              {mentoringCaseStudy.title[language]}
            </h3>

            <p className="mt-2 text-xs leading-relaxed text-text-muted-accessible sm:text-sm">
              {mentoringCaseStudy.context[language]}
            </p>

            <div className="mt-4 space-y-3.5 border-t border-border-subtle pt-4 text-xs sm:text-sm">
              <div>
                <h4 className="font-semibold text-brand-dark">{cs.menteeLabel}</h4>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-text-muted-accessible">
                  {mentoringCaseStudy.menteeActivities[language].map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-brand-dark">{cs.mentorLabel}</h4>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-text-muted-accessible">
                  {mentoringCaseStudy.mentorResponsibilities[language].map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-auto pt-4">
              <div className="flex items-start gap-2 rounded-lg border border-border-subtle bg-bg-primary p-3 text-xs leading-relaxed text-text-muted-accessible">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-accent" aria-hidden="true" />
                <p>
                  <span className="font-semibold text-brand-dark">{cs.noteLabel}: </span>
                  {mentoringCaseStudy.note[language]}
                </p>
              </div>
            </div>
          </article>
        </div>
      </Container>
    </Section>
  )
}
