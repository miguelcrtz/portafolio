import type { MentoringCaseStudy, SoftwareEvaluationCaseStudy } from '../types/portfolio'

export const mentoringCaseStudy: MentoringCaseStudy = {
  id: 'mentoring-it-infrastructure',
  title: {
    es: 'Acompañamiento técnico en diagnóstico de infraestructura TI',
    en: 'Technical Mentoring in IT Infrastructure Diagnostics',
  },
  context: {
    es: 'Acompañamiento técnico y formativo a una pasante de Telemática durante actividades de levantamiento de inventario, análisis de red y preparación para administración de infraestructura.',
    en: 'Technical and educational mentoring of a Telematics intern during IT asset inventory, network analysis, and infrastructure administration preparation.',
  },
  menteeActivities: {
    es: [
      'Levantamiento de información de equipos, direcciones IP, configuración de red, sistemas operativos y ubicación departamental.',
      'Organización y estructuración de una base de datos centralizada para inventario tecnológico.',
      'Diseño de topologías de red mediante Cisco Packet Tracer bajo orientación técnica.',
    ],
    en: [
      'Collection of workstation data, IP addresses, network configuration, operating systems, and departmental locations.',
      'Organization and structuring of a centralized database for IT asset inventory.',
      'Design of network topologies using Cisco Packet Tracer under technical guidance.',
    ],
  },
  mentorResponsibilities: {
    es: [
      'Orientación técnica continua sobre criterios de levantamiento de infraestructura y diagnóstico de red.',
      'Guía metodológica para la estructuración del inventario tecnológico centralizado.',
      'Orientación en el diseño de topologías de red en Cisco Packet Tracer.',
      'Elaboración de material formativo para el diagnóstico de infraestructura y preparación para Active Directory.',
    ],
    en: [
      'Ongoing technical guidance on infrastructure discovery criteria and network diagnostics.',
      'Methodological guidance for structuring the centralized IT inventory.',
      'Guidance on designing network topologies in Cisco Packet Tracer.',
      'Preparation of training material for infrastructure diagnostics and Active Directory readiness.',
    ],
  },
  note: {
    es: 'El acompañamiento incluyó orientación práctica con Cisco Packet Tracer para fines formativos; no implica certificación propia de Cisco.',
    en: 'Mentoring included practical guidance with Cisco Packet Tracer for training purposes; it does not represent a personal Cisco certification.',
  },
}

export const evaluationCaseStudy: SoftwareEvaluationCaseStudy = {
  id: 'functional-review-inventory',
  title: {
    es: 'Revisión funcional de un sistema de inventario y abastecimiento',
    en: 'Functional Review of an Inventory and Supply System',
  },
  context: {
    es: 'Revisión funcional manual de una aplicación empresarial desplegada en producción, enfocada en verificar comportamiento operativo, consistencia de vistas y trazabilidad entre módulos.',
    en: 'Manual functional review of a production enterprise application focused on verifying operational behavior, view consistency, and cross-module traceability.',
  },
  scope: {
    es: [
      'Navegación y consulta de seis perfiles de usuario.',
      'Evaluación de módulos, reportes, filtros, indicadores y documentos.',
      'Identificación de inconsistencias funcionales, problemas de consulta y trazabilidad.',
      'Clasificación de hallazgos por prioridad.',
      'Elaboración de un informe técnico con recomendaciones.',
    ],
    en: [
      'Navigation and inspection across six user profiles.',
      'Evaluation of modules, reports, filters, indicators, and documents.',
      'Identification of functional inconsistencies, query issues, and traceability gaps.',
      'Classification of findings by priority.',
      'Preparation of a technical report with actionable recommendations.',
    ],
  },
  methodology: {
    es: 'Pruebas exploratorias manuales y consulta de información en modo de solo lectura.',
    en: 'Manual exploratory testing and read-only information inspection.',
  },
  disclaimer: {
    es: 'Esta actividad no constituyó una auditoría integral ni una certificación de calidad o seguridad. No se inspeccionó código fuente ni base de datos, y no se realizaron pruebas transaccionales.',
    en: 'This activity did not constitute a comprehensive audit or a quality/security certification. Neither source code nor database internals were inspected, and no transactional tests were performed.',
  },
}
