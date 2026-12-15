import { ProjectCard } from '../components/ProjectCard'
import { Container, Section, SectionHeader } from '../components/ui'
import { projectsData } from '../data/projects'
import { useLanguage } from '../hooks/useLanguage'

export function Projects() {
  const { t } = useLanguage()

  return (
    <Section id="proyectos" surface="secondary" aria-labelledby="projects-heading">
      <Container>
        <SectionHeader
          id="projects-heading"
          title={t.sections.projects.title}
          subtitle={t.sections.projects.subtitle}
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {projectsData.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </Container>
    </Section>
  )
}
