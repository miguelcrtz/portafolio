import { Globe, Menu, Terminal, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Container } from '../components/ui'
import { profileData } from '../data/profile'
import { useLanguage } from '../hooks/useLanguage'
import type { Language } from '../types/portfolio'

const NAV_ITEMS = [
  { href: '#inicio', key: 'home' },
  { href: '#sobre-mi', key: 'about' },
  { href: '#tecnologias', key: 'technologies' },
  { href: '#proyectos', key: 'projects' },
  { href: '#experiencia', key: 'experience' },
  { href: '#contacto', key: 'contact' },
] as const

export function Navbar() {
  const { language, setLanguage, t } = useLanguage()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    if (!isMenuOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isMenuOpen])

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang)
  }

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-bg-primary/95 backdrop-blur-sm">
      <Container>
        <div className="flex h-16 items-center justify-between gap-4">
          <a
            href="#inicio"
            onClick={closeMenu}
            className="inline-flex items-center gap-2.5 text-brand-dark transition-colors hover:text-brand-accent"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-dark text-white">
              <Terminal className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="text-sm font-semibold tracking-tight sm:text-base">
              {profileData.name}
            </span>
          </a>

          <nav aria-label={t.a11y.navPrimary} className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.key}
                href={item.href}
                className="rounded-md px-3 py-2 text-sm font-medium text-text-muted-accessible transition-colors hover:bg-bg-secondary hover:text-brand-dark"
              >
                {t.nav[item.key]}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div
              role="group"
              aria-label={t.a11y.languageSelector}
              className="inline-flex items-center rounded-lg border border-border-subtle bg-bg-secondary p-0.5"
            >
              <Globe
                className="ml-2 mr-1 hidden h-3.5 w-3.5 text-text-secondary sm:block"
                aria-hidden="true"
              />
              {(['es', 'en'] as const).map((lang) => {
                const isActive = language === lang
                return (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => handleLanguageChange(lang)}
                    aria-pressed={isActive}
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold uppercase transition-colors ${
                      isActive
                        ? 'bg-brand-dark text-white shadow-2xs'
                        : 'text-text-muted-accessible hover:text-brand-dark'
                    }`}
                  >
                    {lang}
                  </button>
                )
              })}
            </div>

            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={isMenuOpen ? t.a11y.closeMenu : t.a11y.openMenu}
              className="inline-flex items-center justify-center rounded-lg border border-border-subtle p-2 text-brand-dark transition-colors hover:bg-bg-secondary lg:hidden"
            >
              {isMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <nav
            id="mobile-navigation"
            aria-label={t.a11y.navMobile}
            className="border-t border-border-subtle py-3 lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.key}>
                  <a
                    href={item.href}
                    onClick={closeMenu}
                    className="block rounded-lg px-3 py-2.5 text-sm font-medium text-text-primary transition-colors hover:bg-bg-secondary hover:text-brand-accent"
                  >
                    {t.nav[item.key]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </Container>
    </header>
  )
}
