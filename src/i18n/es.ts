export interface TranslationSchema {
  meta: {
    title: string
    description: string
  }
  a11y: {
    skipToContent: string
    languageSelector: string
    openMenu: string
    closeMenu: string
    navPrimary: string
    navMobile: string
  }
  nav: {
    home: string
    about: string
    technologies: string
    projects: string
    experience: string
    contact: string
  }
  hero: {
    greeting: string
    viewProjects: string
    downloadCv: string
    contactMe: string
    photoAlt: string
    visual: {
      title: string
      frontendLabel: string
      frontendDetail: string
      backendLabel: string
      backendDetail: string
      databaseLabel: string
      databaseDetail: string
      opsLabel: string
      opsDetail: string
    }
  }
  sections: {
    about: {
      title: string
      subtitle: string
      languagesTitle: string
    }
    technologies: {
      title: string
      subtitle: string
      categories: {
        development: string
        databases: string
        practices: string
        infrastructure: string
        other: string
      }
    }
    projects: {
      title: string
      subtitle: string
      problemLabel: string
      solutionLabel: string
      technologiesLabel: string
      demoLink: string
      repoLink: string
      noScreenshot: string
    }
    caseStudies: {
      title: string
      subtitle: string
      mentoringBadge: string
      evaluationBadge: string
      contextLabel: string
      menteeLabel: string
      mentorLabel: string
      scopeLabel: string
      methodologyLabel: string
      disclaimerLabel: string
      noteLabel: string
    }
    experience: {
      title: string
      subtitle: string
    }
    education: {
      title: string
      subtitle: string
      academicTitle: string
      certificationsTitle: string
      completedLabel: string
      inProgressLabel: string
    }
    contact: {
      title: string
      subtitle: string
      emailLabel: string
      githubLabel: string
      linkedinLabel: string
      cvLabel: string
      pendingMessage: string
    }
  }
  footer: {
    rights: string
  }
}

export const es: TranslationSchema = {
  meta: {
    title: 'Miguel Cortez — Ingeniero en Informática | Full-Stack Developer',
    description:
      'Portafolio profesional de Miguel Cortez, Ingeniero en Informática y Desarrollador Full-Stack con experiencia en Laravel, PHP, React, JavaScript y SQL.',
  },
  a11y: {
    skipToContent: 'Saltar al contenido principal',
    languageSelector: 'Cambiar idioma',
    openMenu: 'Abrir menú de navegación',
    closeMenu: 'Cerrar menú de navegación',
    navPrimary: 'Navegación principal',
    navMobile: 'Navegación móvil',
  },
  nav: {
    home: 'Inicio',
    about: 'Sobre mí',
    technologies: 'Tecnologías',
    projects: 'Proyectos',
    experience: 'Experiencia',
    contact: 'Contacto',
  },
  hero: {
    greeting: 'Disponible para oportunidades profesionales remotas e internacionales',
    viewProjects: 'Ver proyectos',
    downloadCv: 'Descargar CV',
    contactMe: 'Contactar',
    photoAlt: 'Fotografía profesional de Miguel Cortez, Ingeniero en Informática y Desarrollador Full-Stack',
    visual: {
      title: 'Enfoque de Ingeniería',
      frontendLabel: 'Frontend',
      frontendDetail: 'React · TypeScript · JavaScript · Tailwind CSS',
      backendLabel: 'Backend',
      backendDetail: 'PHP · Laravel · APIs REST',
      databaseLabel: 'Bases de datos',
      databaseDetail: 'SQL · MySQL · MariaDB · PostgreSQL',
      opsLabel: 'Producción y TI',
      opsDetail: 'Git · Caché · Procesamiento asíncrono · Despliegues',
    },
  },
  sections: {
    about: {
      title: 'Sobre mí',
      subtitle: 'Perfil orientado al desarrollo de aplicaciones empresariales, infraestructura TI y mentoría técnica.',
      languagesTitle: 'Idiomas',
    },
    technologies: {
      title: 'Tecnologías y competencias',
      subtitle: 'Herramientas, lenguajes y prácticas utilizadas en desarrollo, bases de datos e infraestructura.',
      categories: {
        development: 'Desarrollo',
        databases: 'Bases de datos',
        practices: 'Herramientas y prácticas',
        infrastructure: 'Infraestructura',
        other: 'Otras herramientas',
      },
    },
    projects: {
      title: 'Proyectos',
      subtitle: 'Aplicaciones y módulos desarrollados para resolver necesidades operativas y administrativas.',
      problemLabel: 'Problema que resuelve',
      solutionLabel: 'Solución implementada',
      technologiesLabel: 'Tecnologías',
      demoLink: 'Ver demostración',
      repoLink: 'Código en GitHub',
      noScreenshot: 'Captura pendiente de añadir',
    },
    caseStudies: {
      title: 'Mentoría y evaluación técnica',
      subtitle: 'Acompañamiento técnico y análisis funcional en entornos de infraestructura y producción.',
      mentoringBadge: 'Mentoría técnica',
      evaluationBadge: 'Evaluación funcional',
      contextLabel: 'Contexto',
      menteeLabel: 'Actividades realizadas por la pasante',
      mentorLabel: 'Responsabilidades de orientación y acompañamiento',
      scopeLabel: 'Alcance de la revisión',
      methodologyLabel: 'Metodología',
      disclaimerLabel: 'Aclaración de alcance',
      noteLabel: 'Nota',
    },
    experience: {
      title: 'Experiencia profesional',
      subtitle: 'Trayectoria en desarrollo de software, soporte técnico y gestión operativa.',
    },
    education: {
      title: 'Formación y certificaciones',
      subtitle: 'Educación universitaria, certificaciones obtenidas y formación complementaria en curso.',
      academicTitle: 'Formación académica',
      certificationsTitle: 'Certificaciones y formación complementaria',
      completedLabel: 'Completadas',
      inProgressLabel: 'En curso',
    },
    contact: {
      title: 'Contacto',
      subtitle: 'Canales profesionales disponibles para oportunidades laborales y colaboración técnica.',
      emailLabel: 'Correo electrónico',
      githubLabel: 'GitHub',
      linkedinLabel: 'LinkedIn',
      cvLabel: 'Currículum Vitae',
      pendingMessage: 'Los canales de contacto directo se habilitarán aquí una vez configurados en el archivo de perfil.',
    },
  },
  footer: {
    rights: 'Todos los derechos reservados.',
  },
}
