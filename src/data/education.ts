import type {
  CertificationItem,
  EducationItem,
  SpokenLanguageItem,
} from '../types/portfolio'

export const educationData: EducationItem[] = [
  {
    id: 'ing-informatica',
    degree: {
      es: 'Ingeniería en Informática',
      en: 'B.Eng. in Computer Engineering',
    },
    institution: 'UPTOSCR',
    period: {
      es: 'Septiembre de 2013 – Diciembre de 2015',
      en: 'September 2013 – December 2015',
    },
  },
  {
    id: 'tsu-informatica',
    degree: {
      es: 'Técnico Superior Universitario en Informática',
      en: 'Higher University Technician in Computer Science',
    },
    institution: 'UPTOSCR',
    period: {
      es: 'Septiembre de 2008 – Julio de 2013',
      en: 'September 2008 – July 2013',
    },
  },
  {
    id: 'tecnico-medio',
    degree: {
      es: 'Técnico Medio en Comercio y Servicios Administrativos, mención Informática',
      en: 'Vocational Technician in Commerce and Administrative Services, IT Track',
    },
    institution: 'Colegio Nuestra Señora del Valle',
    period: {
      es: 'Septiembre de 2004 – Julio de 2007',
      en: 'September 2004 – July 2007',
    },
  },
]

export const certificationsData: CertificationItem[] = [
  {
    id: 'google-it-support',
    name: 'Google IT Support Professional Certificate',
    status: 'completed',
  },
  {
    id: 'azure-fundamentals',
    name: 'Microsoft Azure Fundamentals Specialization',
    status: 'completed',
  },
  {
    id: 'google-it-automation',
    name: 'Google IT Automation with Python Professional Certificate',
    status: 'in_progress',
  },
  {
    id: 'ibm-data-analytics',
    name: 'IBM Data Analytics with Excel and R Professional Certificate',
    status: 'in_progress',
  },
  {
    id: 'ibm-full-stack',
    name: 'IBM Full Stack Software Developer Professional Certificate',
    status: 'in_progress',
  },
  {
    id: 'ibm-data-engineering',
    name: 'IBM Data Engineering Professional Certificate',
    status: 'in_progress',
  },
]

export const spokenLanguagesData: SpokenLanguageItem[] = [
  {
    id: 'es',
    name: { es: 'Español', en: 'Spanish' },
    level: { es: 'Nativo', en: 'Native' },
  },
  {
    id: 'en',
    name: { es: 'Inglés', en: 'English' },
    level: { es: 'C1', en: 'C1' },
  },
  {
    id: 'de',
    name: { es: 'Alemán', en: 'German' },
    level: { es: 'B2', en: 'B2' },
  },
  {
    id: 'fr',
    name: { es: 'Francés', en: 'French' },
    level: { es: 'A1', en: 'A1' },
  },
]
