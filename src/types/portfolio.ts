export type Language = 'es' | 'en'

export type LocalizedText = Record<Language, string>

export type LocalizedList = Record<Language, string[]>

export interface ProfileConfig {
  name: string
  role: LocalizedText
  tagline: LocalizedText
  aboutSummary: LocalizedText
  email?: string
  githubUrl?: string
  linkedinUrl?: string
  cvUrl: Partial<Record<Language, string>>
}

export type TechCategoryId =
  | 'core'
  | 'complementary'
  | 'databasesTools'
  | 'infrastructure'

export interface TechnologyCategory {
  id: TechCategoryId
  featured?: boolean
  items: Array<string | LocalizedText>
}

export interface ProjectScreenshot {
  src: string
  alt: LocalizedText
}

export interface Project {
  id: string
  badge?: LocalizedText
  title: LocalizedText
  summary: LocalizedText
  problem: LocalizedText
  solution: LocalizedText
  highlights?: LocalizedList
  technologies: string[]
  screenshots?: ProjectScreenshot[]
  demoUrl?: string
  repoUrl?: string
}

export interface ExperienceItem {
  id: string
  role: LocalizedText
  company: string | LocalizedText
  period: LocalizedText
  location?: LocalizedText
  summary: LocalizedText
  responsibilities: LocalizedList
}

export interface MentoringCaseStudy {
  id: string
  title: LocalizedText
  context: LocalizedText
  menteeActivities: LocalizedList
  mentorResponsibilities: LocalizedList
  note: LocalizedText
}

export interface SoftwareEvaluationCaseStudy {
  id: string
  title: LocalizedText
  context: LocalizedText
  scope: LocalizedList
  methodology: LocalizedText
  disclaimer: LocalizedText
}

export interface EducationItem {
  id: string
  degree: LocalizedText
  institution: string
  period: LocalizedText
}

export type CertificationStatus = 'completed' | 'in_progress'

export interface CertificationItem {
  id: string
  name: string
  status: CertificationStatus
}

export interface SpokenLanguageItem {
  id: string
  name: LocalizedText
  level: LocalizedText
}
