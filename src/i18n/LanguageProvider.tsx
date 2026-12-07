import {
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import LanguageContext from './language-context'
import { translations, type Language } from './translations'

interface LanguageProviderProps {
  children: ReactNode
}

const supportedLanguages: Language[] = ['es', 'en', 'fr']

function getInitialLanguage(): Language {
  const savedLanguage = localStorage.getItem('fusion-language')

  if (
    savedLanguage &&
    supportedLanguages.includes(savedLanguage as Language)
  ) {
    return savedLanguage as Language
  }

  const browserLanguage = navigator.language.slice(0, 2)

  if (supportedLanguages.includes(browserLanguage as Language)) {
    return browserLanguage as Language
  }

  return 'es'
}

function LanguageProvider({ children }: LanguageProviderProps) {
  const [language, setLanguage] = useState<Language>(getInitialLanguage)

  useEffect(() => {
    document.documentElement.lang = language
    localStorage.setItem('fusion-language', language)
  }, [language])

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      copy: translations[language],
    }),
    [language],
  )

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

export default LanguageProvider
