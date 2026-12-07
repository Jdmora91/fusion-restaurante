import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import LanguageProvider from './i18n/LanguageProvider'
import './styles/variables.css'
import './styles/reset.css'
import './styles/global.css'
import './styles/animations.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </StrictMode>,
)
