import type { ProfileConfig } from '../types/portfolio'

export const profileData: ProfileConfig = {
  name: 'Miguel Cortez',
  role: {
    es: 'Ingeniero en Informática | Full-Stack Developer',
    en: 'Computer Engineer | Full-Stack Developer',
  },
  tagline: {
    es: 'Desarrollo y mantenimiento de aplicaciones web empresariales con Laravel, PHP, React, JavaScript y SQL, orientado a funcionalidades de negocio, APIs REST y estabilidad en producción.',
    en: 'Development and maintenance of enterprise web applications with Laravel, PHP, React, JavaScript, and SQL, focused on business workflows, REST APIs, and production stability.',
  },
  aboutSummary: {
    es: 'Ingeniero en Informática y desarrollador de software con experiencia en el desarrollo y mantenimiento de aplicaciones web empresariales utilizando Laravel, PHP, React, JavaScript y SQL. Experiencia en implementación de funcionalidades de negocio, integración mediante API REST, optimización del rendimiento, procesamiento asíncrono y resolución de incidencias en producción. Complementa su perfil con conocimientos de infraestructura TI, soporte técnico, documentación y mentoría técnica.',
    en: 'Computer Engineer and software developer experienced in building and maintaining enterprise web applications using Laravel, PHP, React, JavaScript, and SQL. Skilled in implementing business features, REST API integration, performance optimization, asynchronous processing, and resolving production incidents. Complements this background with IT infrastructure knowledge, technical support, documentation, and technical mentoring.',
  },
  email: 'miguelangelantonioc@gmail.com',
  githubUrl: undefined,
  linkedinUrl: 'https://linkedin.com/in/computerengineermiguelcortez',
  // Coloca tus PDFs reales en public/cv/ y define aquí las rutas (ej. '/cv/cv-es.pdf') para habilitar la descarga.
  cvUrl: {
    es: undefined,
    en: undefined,
  },
}
