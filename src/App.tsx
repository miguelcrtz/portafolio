import { LanguageProvider } from './context/LanguageProvider'
import { useLanguage } from './hooks/useLanguage'
import { About } from './sections/About'
import { CaseStudies } from './sections/CaseStudies'
import { Contact } from './sections/Contact'
import { Education } from './sections/Education'
import { Experience } from './sections/Experience'
import { Footer } from './sections/Footer'
import { Hero } from './sections/Hero'
import { Navbar } from './sections/Navbar'
import { Projects } from './sections/Projects'
import { Technologies } from './sections/Technologies'

function PortfolioLayout() {
  const { t } = useLanguage()

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-brand-dark focus:px-4 focus:py-2 focus:text-white"
      >
        {t.a11y.skipToContent}
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <Hero />
        <About />
        <Technologies />
        <Projects />
        <CaseStudies />
        <Experience />
        <Education />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}

export function App() {
  return (
    <LanguageProvider>
      <PortfolioLayout />
    </LanguageProvider>
  )
}

export default App
