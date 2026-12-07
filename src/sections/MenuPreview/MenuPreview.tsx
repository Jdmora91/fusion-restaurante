import { useRef } from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import Reveal from '../../components/Reveal/Reveal'
import useLanguage from '../../i18n/useLanguage'
import styles from './MenuPreview.module.css'

function MenuPreview() {
  const sectionRef = useRef<HTMLElement>(null)
  const shouldReduceMotion = useReducedMotion()
  const { copy } = useLanguage()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 38,
    damping: 25,
    mass: 1.1,
  })

  const stackY = useTransform(smoothProgress, [0, 1], [84, -54])
  const frontY = useTransform(smoothProgress, [0, 1], [42, -30])
  const backRotate = useTransform(smoothProgress, [0, 1], [-9, -3])
  const middleRotate = useTransform(smoothProgress, [0, 1], [8, 3])
  const contentY = useTransform(smoothProgress, [0, 1], [36, -34])
  const lineScale = useTransform(smoothProgress, [0.08, 0.5], [0, 1])

  return (
    <section
      ref={sectionRef}
      id="menu"
      className={styles.menu}
      aria-labelledby="menu-preview-title"
    >
      <motion.span
        className={styles.progressLine}
        style={shouldReduceMotion ? undefined : { scaleX: lineScale }}
        aria-hidden="true"
      />

      <div className={`container ${styles.layout}`}>
        <motion.div
          className={styles.content}
          style={shouldReduceMotion ? undefined : { y: contentY }}
        >
          <Reveal duration={1.25}>
            <p className="eyebrow">{copy.menu.previewKicker}</p>
            <h2 id="menu-preview-title" className={styles.title}>
              {copy.menu.previewTitle}
            </h2>
          </Reveal>

          <Reveal delay={0.14} duration={1.2}>
            <p className={styles.description}>
              {copy.menu.previewDescription}
            </p>

            <div className={styles.actions}>
              <a className={styles.primaryAction} href="/menu">
                <span>{copy.menu.onlineAction}</span>
                <span className={styles.actionIcon} aria-hidden="true">
                  ↗
                </span>
              </a>

              <a
                className={styles.downloadAction}
                href="/menu/menu-fusion.pdf"
                download
              >
                {copy.menu.downloadAction}
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </Reveal>

          <div className={styles.meta}>
            <span>{copy.menu.folioLabel}</span>
            <span>{copy.menu.pagesLabel}</span>
          </div>
        </motion.div>

        <Reveal
          className={styles.visualReveal}
          direction="right"
          amount={0.18}
          duration={1.4}
        >
          <motion.div
            className={styles.visual}
            style={shouldReduceMotion ? undefined : { y: stackY }}
          >
            <motion.figure
              className={`${styles.menuPage} ${styles.pageBack}`}
              style={
                shouldReduceMotion ? undefined : { rotate: backRotate }
              }
            >
              <img
                src="/menu/pages/menu3.jpeg"
                alt=""
                loading="lazy"
                decoding="async"
              />
            </motion.figure>

            <motion.figure
              className={`${styles.menuPage} ${styles.pageMiddle}`}
              style={
                shouldReduceMotion ? undefined : { rotate: middleRotate }
              }
            >
              <img
                src="/menu/pages/menu5.jpeg"
                alt=""
                loading="lazy"
                decoding="async"
              />
            </motion.figure>

            <motion.figure
              className={`${styles.menuPage} ${styles.pageFront}`}
              style={shouldReduceMotion ? undefined : { y: frontY }}
            >
              <img
                src="/menu/pages/menu8.jpeg"
                alt={copy.menu.pageTitle}
                loading="lazy"
                decoding="async"
              />
            </motion.figure>

            <span className={styles.folio} aria-hidden="true">
              <strong>08</strong>
              <span>FUSIÓN / MENU</span>
            </span>
          </motion.div>
        </Reveal>
      </div>
    </section>
  )
}

export default MenuPreview
