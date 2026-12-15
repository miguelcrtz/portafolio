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
        core: string
        complementary: string
        databasesTools: string
        infrastructure: string
      }
    }
    projects: {
      title: string
      subtitle: string
      problemLabel: string
      solutionLabel: string
      highlightsLabel: string
      technologiesLabel: string
      demoLink: string
      repoLink: string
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
    title: 'Miguel Cortez | Full-Stack Developer — Laravel / React',
    description:
      'Portafolio profesional de Miguel Cortez, Full-Stack Developer especializado en Laravel, PHP, React, JavaScript, SQL y APIs REST para aplicaciones web empresariales.',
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
    greeting: 'Disponible para oportunidades profesionales remotas e internacionales.',
    viewProjects: 'Ver proyectos',
    downloadCv: 'Descargar CV',
    contactMe: 'Contactar',
    photoAlt: 'Fotografía profesional de Miguel Cortez, Full-Stack Developer Laravel y React',
    visual: {
      title: 'Enfoque de Ingeniería',
      frontendLabel: 'Frontend',
      frontendDetail: 'React · JavaScript · TypeScript · Tailwind CSS',
      backendLabel: 'Backend',
      backendDetail: 'Laravel · PHP · APIs REST',
      databaseLabel: 'Bases de datos',
      databaseDetail: 'SQL · MySQL · MariaDB · PostgreSQL',
      opsLabel: 'Producción y TI',
      opsDetail: 'Git · Caché · Procesamiento asíncrono · Despliegues',
    },
  },
  sections: {
    about: {
      title: 'Sobre mí',
      subtitle:
        'Experiencia práctica en desarrollo Full-Stack de aplicaciones empresariales, respaldada por análisis funcional y soporte TI.',
      languagesTitle: 'Idiomas',
    },
    technologies: {
      title: 'Tecnologías y competencias',
      subtitle: 'Stack principal en Laravel y React, junto con herramientas y entornos complementarios.',
      categories: {
        core: 'Desarrollo principal',
        complementary: 'Desarrollo complementario',
        databasesTools: 'Bases de datos y herramientas',
        infrastructure: 'Infraestructura y entorno empresarial',
      },
    },
    projects: {
      title: 'Proyectos principales',
      subtitle:
        'Experiencia profesional real en aplicaciones empresariales y proyecto personal orientado a demostrar capacidades Full-Stack.',
      problemLabel: 'Contexto y necesidad',
      solutionLabel: 'Enfoque e implementación',
      highlightsLabel: 'Contribuciones y funcionalidades clave',
      technologiesLabel: 'Tecnologías',
      demoLink: 'Ver demostración',
      repoLink: 'Código en GitHub',
    },
    caseStudies: {
      title: 'Experiencia complementaria',
      subtitle:
        'Revisión funcional exploratoria, mentoría técnica e infraestructura como respaldo adicional al perfil de desarrollo.',
      mentoringBadge: 'Mentoría e infraestructura',
      evaluationBadge: 'Revisión funcional',
      contextLabel: 'Contexto',
      menteeLabel: 'Actividades realizadas por la pasante',
      mentorLabel: 'Responsabilidades de mentoría y orientación',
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
