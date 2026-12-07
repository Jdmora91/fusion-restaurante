import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import type { Language } from '../../i18n/translations'
import useLanguage from '../../i18n/useLanguage'
import styles from './LanguageSwitcher.module.css'

const languages: Array<{
  code: Language
  shortLabel: string
  label: string
}> = [
  {
    code: 'es',
    shortLabel: 'ES',
    label: 'Español',
  },
  {
    code: 'en',
    shortLabel: 'EN',
    label: 'English',
  },
  {
    code: 'fr',
    shortLabel: 'FR',
    label: 'Français',
  },
]

function LanguageSwitcher() {
  const { language, setLanguage, copy } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const currentLanguage =
    languages.find((item) => item.code === language) ??
    languages[0]

  useEffect(() => {
    function closeOnOutsideClick(event: PointerEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
      }
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }

    document.addEventListener('pointerdown', closeOnOutsideClick)
    document.addEventListener('keydown', closeOnEscape)

    return () => {
      document.removeEventListener(
        'pointerdown',
        closeOnOutsideClick,
      )
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [])

  function selectLanguage(selectedLanguage: Language) {
    setLanguage(selectedLanguage)
    setIsOpen(false)
  }

  return (
    <div className={styles.switcher} ref={containerRef}>
      <button
        className={styles.trigger}
        type="button"
        aria-label={copy.language.selectorLabel}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((current) => !current)}
      >
        <svg
          className={styles.globe}
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18" />
          <path d="M12 3c2.5 2.5 3.7 5.5 3.7 9S14.5 18.5 12 21" />
          <path d="M12 3C9.5 5.5 8.3 8.5 8.3 12S9.5 18.5 12 21" />
        </svg>

        <span>{currentLanguage.shortLabel}</span>

        <svg
          className={`${styles.chevron} ${
            isOpen ? styles.chevronOpen : ''
          }`}
          viewBox="0 0 12 8"
          aria-hidden="true"
        >
          <path d="m1 1 5 5 5-5" />
        </svg>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className={styles.menu}
            role="menu"
            aria-label={copy.language.availableLabel}
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{
              duration: 0.25,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {languages.map((item) => {
              const isSelected = item.code === language

              return (
                <button
                  className={`${styles.option} ${
                    isSelected ? styles.optionSelected : ''
                  }`}
                  type="button"
                  role="menuitemradio"
                  aria-checked={isSelected}
                  key={item.code}
                  onClick={() => selectLanguage(item.code)}
                >
                  <span className={styles.optionCode}>
                    {item.shortLabel}
                  </span>

                  <span>{item.label}</span>

                  {isSelected && (
                    <motion.span
                      className={styles.indicator}
                      layoutId="language-indicator"
                    />
                  )}
                </button>
              )
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default LanguageSwitcher
