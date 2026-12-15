import type { TechnologyCategory } from '../types/portfolio'

export const technologyCategories: TechnologyCategory[] = [
  {
    id: 'development',
    items: [
      'Laravel',
      'PHP',
      'React',
      'JavaScript',
      'TypeScript',
      'HTML',
      'CSS',
      'Tailwind CSS',
      { es: 'API REST', en: 'REST API' },
    ],
  },
  {
    id: 'databases',
    items: ['SQL', 'MySQL', 'MariaDB', 'PostgreSQL'],
  },
  {
    id: 'practices',
    items: [
      'Git',
      { es: 'Depuración', en: 'Debugging' },
      { es: 'Análisis de requerimientos', en: 'Requirements analysis' },
      { es: 'Optimización', en: 'Optimization' },
      { es: 'Caché', en: 'Caching' },
      { es: 'Procesamiento asíncrono', en: 'Asynchronous processing' },
      { es: 'Despliegues', en: 'Deployments' },
    ],
  },
  {
    id: 'infrastructure',
    items: [
      'Windows',
      'Linux',
      { es: 'Redes', en: 'Networking' },
      'Active Directory',
      'Firewalls',
      'Microsoft Azure',
      'Microsoft 365',
    ],
  },
  {
    id: 'other',
    items: ['Splunk', 'HP Service Manager'],
  },
]
