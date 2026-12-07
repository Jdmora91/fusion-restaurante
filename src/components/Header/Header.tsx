import { useEffect, useState } from 'react'
import LanguageSwitcher from '../LanguageSwitcher/LanguageSwitcher'
import useLanguage from '../../i18n/useLanguage'
import logo from '../../assets/images/logo.jpeg'
import styles from './Header.module.css'

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const { copy } = useLanguage()
  const isMenuPage = window.location.pathname.replace(/\/+$/, '') === '/menu'

  const navigation = [
    {
      label: copy.header.concept,
      href: isMenuPage ? '/#concepto' : '#concepto',
    },
    {
      label: copy.header.about,
      href: isMenuPage ? '/#quienes-somos' : '#quienes-somos',
    },
    {
      label: copy.header.gallery,
      href: isMenuPage ? '/#galeria' : '#galeria',
    },
    { label: copy.header.menu, href: isMenuPage ? '/menu' : '#menu' },
    {
      label: copy.header.visit,
      href: isMenuPage ? '/#contacto' : '#contacto',
    },
  ]

  useEffect(() => {
    function updateHeader() {
      setIsScrolled(window.scrollY > 28)
    }

    updateHeader()
    window.addEventListener('scroll', updateHeader, { passive: true })

    return () => window.removeEventListener('scroll', updateHeader)
  }, [])

  useEffect(() => {
    if (!isMenuOpen) {
      document.body.style.removeProperty('overflow')
      return
    }

    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.removeProperty('overflow')
    }
  }, [isMenuOpen])

  function closeMenu() {
    setIsMenuOpen(false)
  }

  return (
    <header
      className={`${styles.header} ${
        isScrolled ? styles.headerScrolled : ''
      }`}
    >
      <div className={styles.inner}>
        <a
          className={styles.brand}
          href={isMenuPage ? '/' : '#inicio'}
          aria-label={copy.header.homeLabel}
          onClick={closeMenu}
        >
          <img
            className={styles.logo}
            src={logo}
            alt={copy.header.logoAlt}
          />
        </a>

        <button
          className={`${styles.menuButton} ${
            isMenuOpen ? styles.menuButtonOpen : ''
          }`}
          type="button"
          aria-label={
            isMenuOpen ? copy.header.closeMenu : copy.header.openMenu
          }
          aria-expanded={isMenuOpen}
          aria-controls="main-navigation"
          onClick={() => setIsMenuOpen((current) => !current)}
        >
          <span />
          <span />
        </button>

        <nav
          id="main-navigation"
          className={`${styles.navigation} ${
            isMenuOpen ? styles.navigationOpen : ''
          }`}
          aria-label={copy.header.navigationLabel}
        >
          <div className={styles.mobileMenuIntro} aria-hidden="true">
            <span className={styles.mobileMenuLabel}>Menu / Navigation</span>
            <span className={styles.mobileMenuBrand}>Fusión</span>
          </div>

          <ul className={styles.navigationList}>
            {navigation.map((item, index) => (
              <li key={item.href}>
                <a
                  className={styles.navigationLink}
                  href={item.href}
                  onClick={closeMenu}
                >
                  <span className={styles.linkIndex} aria-hidden="true">
                    0{index + 1}
                  </span>
                  {item.label}
                </a>
              </li>
            ))}

            <li className={styles.languageItem}>
              <LanguageSwitcher />
            </li>

            <li>
              <a
                className={styles.reservationLink}
                href={isMenuPage ? '/#contacto' : '#contacto'}
                onClick={closeMenu}
              >
                <span>{copy.header.reserve}</span>
                <span className={styles.reserveArrow} aria-hidden="true">
                  ↗
                </span>
              </a>
            </li>
          </ul>

          <div className={styles.mobileMenuFooter}>
            <span>{copy.visit.locationNote}</span>
            <a href="tel:+50685193680">{copy.visit.phoneValue}</a>
          </div>
        </nav>
      </div>
    </header>
  )
}

export default Header
