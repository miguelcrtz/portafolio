import { ExternalLink, FolderGit2, Image as ImageIcon } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage'
import type { Project } from '../types/portfolio'
import { Badge, Button } from './ui'

interface ProjectCardProps {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { language, t } = useLanguage()
  const primaryScreenshot = project.screenshots?.[0]

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-border-subtle bg-bg-primary shadow-2xs transition-colors hover:border-brand-accent/40">
      <div className="border-b border-border-subtle bg-bg-secondary/70">
        {primaryScreenshot ? (
          <img
            src={primaryScreenshot.src}
            alt={primaryScreenshot.alt[language]}
            loading="lazy"
            className="h-48 w-full object-cover object-top"
          />
        ) : (
          <div className="flex h-40 items-center justify-center gap-2 text-xs font-medium text-text-muted-accessible">
            <ImageIcon className="h-4 w-4 text-text-secondary" aria-hidden="true" />
            <span>{t.sections.projects.noScreenshot}</span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold text-brand-dark">
          {project.title[language]}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-text-muted-accessible">
          {project.summary[language]}
        </p>

        <dl className="mt-5 space-y-4 border-t border-border-subtle pt-4 text-sm">
          <div>
            <dt className="font-semibold text-brand-dark">
              {t.sections.projects.problemLabel}
            </dt>
            <dd className="mt-1 leading-relaxed text-text-muted-accessible">
              {project.problem[language]}
            </dd>
          </div>

          <div>
            <dt className="font-semibold text-brand-dark">
              {t.sections.projects.solutionLabel}
            </dt>
            <dd className="mt-1 leading-relaxed text-text-muted-accessible">
              {project.solution[language]}
            </dd>
          </div>
        </dl>

        <div className="mt-5 pt-2">
          <p className="sr-only">{t.sections.projects.technologiesLabel}</p>
          <ul className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <li key={tech}>
                <Badge variant="neutral">{tech}</Badge>
              </li>
            ))}
          </ul>
        </div>

        {(project.demoUrl || project.repoUrl) && (
          <div className="mt-6 flex flex-wrap gap-3 border-t border-border-subtle pt-4">
            {project.demoUrl && (
              <Button
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="sm"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.sections.projects.demoLink}</span>
              </Button>
            )}

            {project.repoUrl && (
              <Button
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                size="sm"
              >
                <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.sections.projects.repoLink}</span>
              </Button>
            )}
          </div>
        )}
      </div>
    </article>
  )
}
