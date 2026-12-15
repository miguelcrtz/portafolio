import { createContext } from 'react'
import type { TranslationSchema } from '../i18n'
import type { Language } from '../types/portfolio'

export interface LanguageContextValue {
  language: Language
  setLanguage: (lang: Language) => void
  toggleLanguage: () => void
  t: TranslationSchema
}

export const LanguageContext = createContext<LanguageContextValue | undefined>(undefined)
