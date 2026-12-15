import type { ProfileConfig } from '../types/portfolio'

export const profileData: ProfileConfig = {
  name: 'Miguel Cortez',
  role: {
    es: 'Full-Stack Developer — Laravel / React',
    en: 'Full-Stack Developer — Laravel / React',
  },
  tagline: {
    es: 'Desarrollador de aplicaciones web empresariales con experiencia práctica en Laravel, PHP, React, JavaScript, SQL y APIs REST, orientado a la estabilidad y mantenimiento en producción.',
    en: 'Enterprise web application developer with hands-on experience in Laravel, PHP, React, JavaScript, SQL, and REST APIs, focused on production stability and maintenance.',
  },
  aboutSummary: {
    es: 'Ingeniero en Informática especializado en el desarrollo y mantenimiento evolutivo de aplicaciones web empresariales. Mi trabajo diario abarca la implementación de módulos de negocio, integración frontend/backend mediante APIs REST, optimización de consultas SQL y diagnóstico de incidencias en producción. De forma complementaria, aporto experiencia en soporte técnico, infraestructura TI, análisis funcional, documentación y mentoría.',
    en: 'Computer Engineer specialized in building and maintaining enterprise web applications. My day-to-day work covers implementing business modules, frontend/backend integration through REST APIs, SQL query optimization, and production incident troubleshooting. Additionally, I bring complementary experience in technical support, IT infrastructure, functional analysis, documentation, and mentoring.',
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
