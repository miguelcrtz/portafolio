import { Container } from '../components/ui'
import { profileData } from '../data/profile'
import { useLanguage } from '../hooks/useLanguage'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  const { language, t } = useLanguage()

  return (
    <footer className="border-t border-border-subtle bg-bg-primary py-8">
      <Container>
        <div className="flex flex-col items-start justify-between gap-3 text-sm text-text-muted-accessible sm:flex-row sm:items-center">
          <div>
            <p className="font-semibold text-brand-dark">{profileData.name}</p>
            <p className="text-xs">{profileData.role[language]}</p>
          </div>

          <p className="text-xs">
            © {CURRENT_YEAR} {profileData.name}. {t.footer.rights}
          </p>
        </div>
      </Container>
    </footer>
  )
}
