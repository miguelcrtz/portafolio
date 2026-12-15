import { Briefcase, Download, ExternalLink, FolderGit2, Mail } from 'lucide-react'
import { Button, Container, Section, SectionHeader } from '../components/ui'
import { profileData } from '../data/profile'
import { useLanguage } from '../hooks/useLanguage'

export function Contact() {
  const { language, t } = useLanguage()
  const c = t.sections.contact

  const email = profileData.email?.trim()
  const linkedinUrl = profileData.linkedinUrl?.trim()
  const githubUrl = profileData.githubUrl?.trim()
  const cvHref = profileData.cvUrl[language]?.trim()

  const hasAnyChannel = Boolean(email || linkedinUrl || githubUrl || cvHref)

  return (
    <Section id="contacto" surface="secondary" aria-labelledby="contact-heading">
      <Container>
        <SectionHeader
          id="contact-heading"
          title={c.title}
          subtitle={c.subtitle}
        />

        {hasAnyChannel ? (
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {email && (
              <a
                href={`mailto:${email}`}
                className="flex items-center gap-4 rounded-2xl border border-border-subtle bg-bg-primary p-5 shadow-2xs transition-colors hover:border-brand-accent"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-bg-secondary text-brand-dark">
                  <Mail className="h-5 w-5 text-brand-accent" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-text-muted-accessible">
                    {c.emailLabel}
                  </p>
                  <p className="mt-0.5 truncate text-sm font-semibold text-brand-dark">
                    {email}
                  </p>
                </div>
              </a>
            )}

            {linkedinUrl && (
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 rounded-2xl border border-border-subtle bg-bg-primary p-5 shadow-2xs transition-colors hover:border-brand-accent"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-bg-secondary text-brand-dark">
                    <Briefcase className="h-5 w-5 text-brand-accent" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-text-muted-accessible">
                      {c.linkedinLabel}
                    </p>
                    <p className="mt-0.5 truncate text-sm font-semibold text-brand-dark">
                      {profileData.name}
                    </p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-text-secondary" aria-hidden="true" />
              </a>
            )}

            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 rounded-2xl border border-border-subtle bg-bg-primary p-5 shadow-2xs transition-colors hover:border-brand-accent"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-bg-secondary text-brand-dark">
                    <FolderGit2 className="h-5 w-5 text-brand-accent" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-text-muted-accessible">
                      {c.githubLabel}
                    </p>
                    <p className="mt-0.5 truncate text-sm font-semibold text-brand-dark">
                      GitHub
                    </p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-text-secondary" aria-hidden="true" />
              </a>
            )}

            {cvHref && (
              <div className="flex items-center justify-between gap-4 rounded-2xl border border-border-subtle bg-bg-primary p-5 shadow-2xs">
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-text-muted-accessible">
                    {c.cvLabel}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-brand-dark">
                    PDF ({language.toUpperCase()})
                  </p>
                </div>
                <Button href={cvHref} download variant="primary" size="sm">
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{t.hero.downloadCv}</span>
                </Button>
              </div>
            )}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-border-subtle bg-bg-primary p-6 text-sm text-text-muted-accessible">
            {c.pendingMessage}
          </div>
        )}
      </Container>
    </Section>
  )
}
