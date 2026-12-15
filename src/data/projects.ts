import type { Project } from '../types/portfolio'

export const projectsData: Project[] = [
  {
    id: 'sistemas-gestion-administrativa-sabates',
    badge: {
      es: 'Experiencia profesional',
      en: 'Professional experience',
    },
    title: {
      es: 'Sistemas de Gestión Administrativa — SABATES',
      en: 'Administrative Management Systems — SABATES',
    },
    summary: {
      es: 'Desarrollo y mantenimiento evolutivo de aplicaciones web empresariales orientadas a procesos administrativos y tributarios internos.',
      en: 'Development and ongoing maintenance of enterprise web applications supporting internal administrative and tax workflows.',
    },
    problem: {
      es: 'Procesos administrativos y tributarios con reglas de negocio específicas que requerían continuidad operativa, trazabilidad y estabilidad en producción.',
      en: 'Administrative and tax workflows with specific business rules requiring operational continuity, traceability, and production stability.',
    },
    solution: {
      es: 'Contribución en la implementación de módulos funcionales con interfaces en React conectadas a APIs en Laravel, junto con mantenimiento correctivo y soporte en producción.',
      en: 'Contributed to implementing functional modules with React interfaces connected to Laravel APIs, alongside corrective maintenance and production support.',
    },
    highlights: {
      es: [
        'Desarrollo de módulos administrativos y tributarios.',
        'Implementación de interfaces de usuario con React.',
        'Integración frontend/backend mediante APIs Laravel.',
        'Gestión de procesos y reglas de negocio.',
        'Diagnóstico y resolución de incidencias en producción.',
      ],
      en: [
        'Development of administrative and tax modules.',
        'User interface implementation with React.',
        'Frontend/backend integration through Laravel APIs.',
        'Management of business processes and rules.',
        'Diagnosis and resolution of production incidents.',
      ],
    },
    technologies: ['Laravel', 'PHP', 'React', 'JavaScript', 'SQL', 'APIs REST'],
    screenshots: [],
    demoUrl: undefined,
    repoUrl: undefined,
  },
  {
    id: 'control-asistencia',
    badge: {
      es: 'Proyecto personal · Caso de estudio',
      en: 'Personal project · Case study',
    },
    title: {
      es: 'Control de Asistencia',
      en: 'Attendance Management System',
    },
    summary: {
      es: 'Aplicación web diseñada para centralizar el registro de jornadas laborales, firmas, ausencias y regularizaciones con control de roles.',
      en: 'Web application designed to centralize work shift tracking, sign-ins, absences, and regularizations with role-based control.',
    },
    problem: {
      es: 'Necesidad de sustituir registros manuales dispersos por un flujo estructurado que garantice validaciones de fechas, estados y trazabilidad entre pasantes y supervisores.',
      en: 'Need to replace fragmented manual records with a structured workflow ensuring date and status validations plus traceability between interns and supervisors.',
    },
    solution: {
      es: 'Plataforma web desarrollada con Laravel, React e Inertia sobre MySQL que integra reglas de validación de jornadas, confirmaciones por rol, gestión de días festivos y regularizaciones.',
      en: 'Web platform built with Laravel, React, and Inertia on MySQL integrating shift validation rules, role-based confirmations, holiday management, and regularizations.',
    },
    highlights: {
      es: [
        'Gestión de jornadas laborales y control de ausencias.',
        'Flujos diferenciados para roles de supervisor y pasante.',
        'Registro de firmas y confirmaciones de asistencia.',
        'Validaciones de fechas y transiciones de estado.',
        'Regularizaciones con trazabilidad de cambios.',
        'Gestión y consideración de días festivos.',
      ],
      en: [
        'Work shift management and absence tracking.',
        'Role-specific workflows for supervisor and intern profiles.',
        'Sign-in records and attendance confirmations.',
        'Date validations and status transitions.',
        'Regularizations with change traceability.',
        'Holiday management and calendar handling.',
      ],
    },
    technologies: ['Laravel', 'React', 'Inertia', 'MySQL'],
    screenshots: [],
    demoUrl: undefined,
    repoUrl: undefined,
  },
]
