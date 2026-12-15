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

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {/* Caso 1: Mentoría técnica */}
          <article className="flex flex-col rounded-2xl border border-border-subtle bg-bg-secondary/50 p-6 sm:p-7">
            <div className="flex items-center gap-2">
              <Badge variant="accent">
                <Users className="h-3.5 w-3.5 text-brand-accent" aria-hidden="true" />
                <span>{cs.mentoringBadge}</span>
              </Badge>
            </div>

            <h3 className="mt-4 text-xl font-bold text-brand-dark">
              {mentoringCaseStudy.title[language]}
            </h3>

            <p className="mt-2.5 text-sm leading-relaxed text-text-muted-accessible">
              {mentoringCaseStudy.context[language]}
            </p>

            <div className="mt-5 space-y-5 border-t border-border-subtle pt-5 text-sm">
              <div>
                <h4 className="font-semibold text-brand-dark">{cs.menteeLabel}</h4>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-text-muted-accessible">
                  {mentoringCaseStudy.menteeActivities[language].map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-brand-dark">{cs.mentorLabel}</h4>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-text-muted-accessible">
                  {mentoringCaseStudy.mentorResponsibilities[language].map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-border-subtle bg-bg-primary p-3.5 text-xs leading-relaxed text-text-muted-accessible">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" aria-hidden="true" />
              <p>
                <span className="font-semibold text-brand-dark">{cs.noteLabel}: </span>
                {mentoringCaseStudy.note[language]}
              </p>
            </div>
          </article>

          {/* Caso 2: Evaluación técnica de software */}
          <article className="flex flex-col rounded-2xl border border-border-subtle bg-bg-secondary/50 p-6 sm:p-7">
            <div className="flex items-center gap-2">
              <Badge variant="accent">
                <ClipboardCheck className="h-3.5 w-3.5 text-brand-accent" aria-hidden="true" />
                <span>{cs.evaluationBadge}</span>
              </Badge>
            </div>

            <h3 className="mt-4 text-xl font-bold text-brand-dark">
              {evaluationCaseStudy.title[language]}
            </h3>

            <p className="mt-2.5 text-sm leading-relaxed text-text-muted-accessible">
              {evaluationCaseStudy.context[language]}
            </p>

            <div className="mt-5 space-y-5 border-t border-border-subtle pt-5 text-sm">
              <div>
                <h4 className="font-semibold text-brand-dark">{cs.scopeLabel}</h4>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-text-muted-accessible">
                  {evaluationCaseStudy.scope[language].map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-brand-dark">{cs.methodologyLabel}</h4>
                <p className="mt-1.5 leading-relaxed text-text-muted-accessible">
                  {evaluationCaseStudy.methodology[language]}
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-brand-accent/25 bg-bg-primary p-3.5 text-xs leading-relaxed text-text-muted-accessible">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-dark" aria-hidden="true" />
              <p>
                <span className="font-semibold text-brand-dark">{cs.disclaimerLabel}: </span>
                {evaluationCaseStudy.disclaimer[language]}
              </p>
            </div>
          </article>
        </div>
      </Container>
    </Section>
  )
}
