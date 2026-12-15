import type { TechnologyCategory } from '../types/portfolio'

export const technologyCategories: TechnologyCategory[] = [
  {
    id: 'core',
    featured: true,
    items: [
      'Laravel',
      'PHP',
      'React',
      'JavaScript',
      'SQL',
      { es: 'APIs REST', en: 'REST APIs' },
    ],
  },
  {
    id: 'complementary',
    items: ['TypeScript', 'Inertia', 'Tailwind CSS', 'MySQL', 'Git'],
  },
  {
    id: 'databasesTools',
    items: ['MariaDB', 'PostgreSQL', 'Splunk', 'HP Service Manager'],
  },
  {
    id: 'infrastructure',
    items: [
      'Active Directory',
      'Firewalls',
      'Microsoft Azure',
      'Microsoft 365',
    ],
  },
]
