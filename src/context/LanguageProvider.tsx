import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { translations } from '../i18n'
import type { Language } from '../types/portfolio'
import { LanguageContext, type LanguageContextValue } from './languageContext'

const STORAGE_KEY = 'portfolio_language'
const DEFAULT_LANGUAGE: Language = 'es'

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') {
    return DEFAULT_LANGUAGE
  }

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'es' || stored === 'en') {
      return stored
    }
  } catch {
    // Ignore storage access errors in restricted environments.
  }

  return DEFAULT_LANGUAGE
}

interface LanguageProviderProps {
  children: ReactNode
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage)

  useEffect(() => {
    document.documentElement.lang = language
    document.title = translations[language].meta.title

    const metaDescription = document.querySelector('meta[name="description"]')
    if (metaDescription) {
      metaDescription.setAttribute('content', translations[language].meta.description)
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, language)
    } catch {
      // Ignore storage write errors.
    }
  }, [language])

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang)
  }, [])

  const toggleLanguage = useCallback(() => {
    setLanguageState((prev) => (prev === 'es' ? 'en' : 'es'))
  }, [])

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage,
      toggleLanguage,
      t: translations[language],
    }),
    [language, setLanguage, toggleLanguage],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
