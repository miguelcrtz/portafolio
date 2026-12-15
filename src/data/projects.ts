import type { Project } from '../types/portfolio'

export const projectsData: Project[] = [
  {
    id: 'control-asistencia',
    title: {
      es: 'Control de Asistencia',
      en: 'Attendance Management System',
    },
    summary: {
      es: 'Aplicación web orientada a la gestión de jornadas laborales, registro de firmas y control de ausencias.',
      en: 'Web application focused on work shift tracking, sign-in records, and absence management.',
    },
    problem: {
      es: 'Necesidad de centralizar el registro diario de jornadas, firmas y ausencias evitando procesos manuales dispersos.',
      en: 'Need to centralize daily shift tracking, sign-ins, and absences, replacing fragmented manual processes.',
    },
    solution: {
      es: 'Implementación de una plataforma web con Laravel, React e Inertia respaldada por MySQL para registrar y consultar jornadas, firmas y ausencias.',
      en: 'Built a web platform using Laravel, React, and Inertia backed by MySQL to record and manage shifts, sign-ins, and absences.',
    },
    technologies: ['Laravel', 'React', 'Inertia', 'MySQL'],
    screenshots: [],
    demoUrl: undefined,
    repoUrl: undefined,
  },
  {
    id: 'sistemas-gestion-administrativa',
    title: {
      es: 'Sistemas de Gestión Administrativa',
      en: 'Administrative Management Systems',
    },
    summary: {
      es: 'Desarrollo de módulos administrativos y tributarios para la operación y seguimiento de procesos internos.',
      en: 'Development of administrative and tax modules to support internal business operations and tracking.',
    },
    problem: {
      es: 'Complejidad operativa en la gestión de flujos administrativos y tributarios que requerían herramientas web estructuradas.',
      en: 'Operational complexity in administrative and tax workflows requiring structured web-based tools.',
    },
    solution: {
      es: 'Diseño e implementación de módulos administrativos y tributarios sobre Laravel, React, Vite y Tailwind CSS.',
      en: 'Designed and implemented administrative and tax modules built with Laravel, React, Vite, and Tailwind CSS.',
    },
    technologies: ['Laravel', 'React', 'Vite', 'Tailwind CSS'],
    screenshots: [],
    demoUrl: undefined,
    repoUrl: undefined,
  },
]
