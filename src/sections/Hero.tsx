import {
  ArrowRight,
  Database,
  Download,
  GitBranch,
  Globe,
  Layout,
  Mail,
  Server,
} from 'lucide-react'
import { Badge, Button, Container, Section } from '../components/ui'
import { profileData } from '../data/profile'
import { useLanguage } from '../hooks/useLanguage'

export function Hero() {
  const { language, t } = useLanguage()
  const cvHref = profileData.cvUrl[language]?.trim()

  const engineeringPillars = [
    {
      icon: Layout,
      label: t.hero.visual.frontendLabel,
      detail: t.hero.visual.frontendDetail,
    },
    {
      icon: Server,
      label: t.hero.visual.backendLabel,
      detail: t.hero.visual.backendDetail,
    },
    {
      icon: Database,
      label: t.hero.visual.databaseLabel,
      detail: t.hero.visual.databaseDetail,
    },
    {
      icon: GitBranch,
      label: t.hero.visual.opsLabel,
      detail: t.hero.visual.opsDetail,
    },
  ]

  return (
    <Section
      id="inicio"
      surface="primary"
      aria-labelledby="hero-title"
      className="pt-10 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-7">
            <Badge variant="accent">
              <Globe className="h-3.5 w-3.5 text-brand-accent" aria-hidden="true" />
              <span>{t.hero.greeting}</span>
            </Badge>

            <div className="space-y-3">
              <p className="text-sm font-semibold uppercase tracking-wider text-brand-accent">
                {profileData.name}
              </p>
              <h1
                id="hero-title"
                className="text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]"
              >
                {profileData.role[language]}
              </h1>
            </div>

            <p className="max-w-2xl text-base leading-relaxed text-text-muted-accessible sm:text-lg">
              {profileData.tagline[language]}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Button href="#proyectos" variant="primary" size="lg">
                <span>{t.hero.viewProjects}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>

              {cvHref && (
                <Button href={cvHref} download variant="outline" size="lg">
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{t.hero.downloadCv}</span>
                </Button>
              )}

              <Button href="#contacto" variant="outline" size="lg">
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{t.hero.contactMe}</span>
              </Button>
            </div>
          </div>

          <div className="order-first mx-auto w-56 sm:w-64 lg:order-last lg:col-span-5 lg:ml-auto lg:w-full lg:max-w-[340px]">
            <figure className="rounded-2xl border border-border-subtle bg-bg-secondary p-2.5 shadow-xs">
              <div className="overflow-hidden rounded-xl border border-border-subtle bg-bg-primary">
                <img
                  src="/images/profile.jpg"
                  alt={t.hero.photoAlt}
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              </div>
              <figcaption className="mt-2.5 px-1 text-center text-xs font-semibold text-brand-dark">
                {profileData.name}
              </figcaption>
            </figure>
          </div>
        </div>

        <div className="mt-12 grid gap-3 border-t border-border-subtle pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {engineeringPillars.map((pillar) => {
            const Icon = pillar.icon
            return (
              <div
                key={pillar.label}
                className="flex items-start gap-3 rounded-xl border border-border-subtle bg-bg-secondary/60 p-3.5 transition-colors hover:border-brand-accent/40"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-bg-primary text-brand-dark shadow-2xs">
                  <Icon className="h-4 w-4 text-brand-accent" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-brand-dark">{pillar.label}</p>
                  <p className="mt-0.5 text-xs text-text-muted-accessible">{pillar.detail}</p>
                </div>
              </div>
            )
          })}
        </div>
      </Container>
    </Section>
  )
}
