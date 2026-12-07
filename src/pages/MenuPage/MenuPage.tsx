import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import Header from '../../components/Header/Header'
import Reveal from '../../components/Reveal/Reveal'
import useLanguage from '../../i18n/useLanguage'
import styles from './MenuPage.module.css'

const menuPages = Array.from({ length: 8 }, (_, index) => ({
  number: index + 1,
  src: `/menu/pages/menu${index + 1}.jpeg`,
}))

function MenuPage() {
  const [currentPage, setCurrentPage] = useState(0)
  const shouldReduceMotion = useReducedMotion()
  const { copy } = useLanguage()

  useEffect(() => {
    const previousTitle = document.title
    document.title = `${copy.menu.pageTitle} · Fusión Restaurante`

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        setCurrentPage((page) => (page + 1) % menuPages.length)
      }

      if (event.key === 'ArrowLeft') {
        setCurrentPage(
          (page) => (page - 1 + menuPages.length) % menuPages.length,
        )
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.title = previousTitle
    }
  }, [copy.menu.pageTitle])

  const previousPage = () => {
    setCurrentPage(
      (page) => (page - 1 + menuPages.length) % menuPages.length,
    )
  }

  const nextPage = () => {
    setCurrentPage((page) => (page + 1) % menuPages.length)
  }

  return (
    <main className={styles.page}>
      <Header />

      <section className={styles.intro} aria-labelledby="menu-page-title">
        <span className={styles.introNumber} aria-hidden="true">
          03
        </span>

        <div className={`container ${styles.introLayout}`}>
          <Reveal duration={1.25}>
            <a className={styles.backLink} href="/">
              <span aria-hidden="true">←</span>
              {copy.menu.backHome}
            </a>

            <p className={`eyebrow ${styles.eyebrow}`}>
              {copy.menu.pageKicker}
            </p>

            <h1 id="menu-page-title" className={styles.title}>
              {copy.menu.pageTitle}
            </h1>
          </Reveal>

          <Reveal delay={0.16} duration={1.2}>
            <div className={styles.introAside}>
              <p>{copy.menu.pageDescription}</p>

              <a
                className={styles.downloadButton}
                href="/menu/menu-fusion.pdf"
                download
              >
                <span>{copy.menu.downloadAction}</span>
                <span className={styles.downloadIcon} aria-hidden="true">
                  ↓
                </span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className={styles.viewer} aria-label={copy.menu.pageTitle}>
        <div className={`container ${styles.viewerLayout}`}>
          <aside className={styles.pageNavigation}>
            <div className={styles.navigationHeading}>
              <span>{copy.menu.folioLabel}</span>
              <span>01—08</span>
            </div>

            <div className={styles.pageList} role="tablist">
              {menuPages.map((page, index) => (
                <button
                  key={page.number}
                  className={`${styles.pageButton} ${
                    currentPage === index ? styles.pageButtonActive : ''
                  }`}
                  type="button"
                  role="tab"
                  aria-selected={currentPage === index}
                  aria-controls="menu-page-panel"
                  onClick={() => setCurrentPage(index)}
                >
                  <span>0{page.number}</span>
                  <span>{copy.menu.categories[index]}</span>
                </button>
              ))}
            </div>
          </aside>

          <div className={styles.stage}>
            <div className={styles.stageHeader}>
              <span>
                {copy.menu.pageLabel} 0{currentPage + 1} / 08
              </span>
              <span>{copy.menu.categories[currentPage]}</span>
            </div>

            <div
              id="menu-page-panel"
              className={styles.pageViewport}
              role="tabpanel"
              aria-live="polite"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.figure
                  key={currentPage}
                  className={styles.currentPage}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 42, rotate: 0.8, scale: 0.985 }
                  }
                  animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -24, scale: 0.99 }
                  }
                  transition={{
                    duration: shouldReduceMotion ? 0.18 : 0.75,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <img
                    src={menuPages[currentPage].src}
                    alt={`${copy.menu.pageLabel} ${currentPage + 1}: ${
                      copy.menu.categories[currentPage]
                    }`}
                    decoding="async"
                  />
                </motion.figure>
              </AnimatePresence>
            </div>

            <div className={styles.controls}>
              <button type="button" onClick={previousPage}>
                <span aria-hidden="true">←</span>
                {copy.menu.previousPage}
              </button>

              <span className={styles.controlLine} aria-hidden="true" />

              <button type="button" onClick={nextPage}>
                {copy.menu.nextPage}
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default MenuPage
