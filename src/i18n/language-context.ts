import { createContext } from 'react'
import type { Language, TranslationCopy } from './translations'

export interface LanguageContextValue {
  language: Language
  setLanguage: (language: Language) => void
  copy: TranslationCopy
}

const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined,
)

export default LanguageContext
