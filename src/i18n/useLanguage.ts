import { useContext } from 'react'
import LanguageContext from './language-context'

function useLanguage() {
  const context = useContext(LanguageContext)

  if (!context) {
    throw new Error(
      'useLanguage debe utilizarse dentro de LanguageProvider',
    )
  }

  return context
}

export default useLanguage
