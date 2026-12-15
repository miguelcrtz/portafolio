import type { Language } from '../types/portfolio'
import { en } from './en'
import { es, type TranslationSchema } from './es'

export const translations: Record<Language, TranslationSchema> = {
  es,
  en,
}

export type { TranslationSchema }
