import { useEffect, useRef } from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import Reveal from '../../components/Reveal/Reveal'
import useLanguage from '../../i18n/useLanguage'
import heroImage from '../../assets/images/salmon-rolls.jpeg'
import styles from './Hero.module.css'

function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const shouldReduceMotion = useReducedMotion()
  const { copy } = useLanguage()

  useEffect(() => {
    const section = sectionRef.current
    const video = videoRef.current

    if (!section || !video || shouldReduceMotion) {
      video?.pause()
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void video.play().catch(() => undefined)
        } else {
          video.pause()
        }
      },
      { threshold: 0.18 },
    )

    observer.observe(section)

    return () => observer.disconnect()
  }, [shouldReduceMotion])

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 42,
    damping: 24,
    mass: 1.05,
  })

  const contentY = useTransform(smoothProgress, [0, 1], [0, -72])
  const contentOpacity = useTransform(
    smoothProgress,
    [0, 0.78],
    [1, 0.28],
  )
  const imageY = useTransform(smoothProgress, [0, 1], [0, 110])
  const imageScale = useTransform(
    smoothProgress,
    [0, 1],
    [1, 1.085],
  )
  const badgeRotate = useTransform(
    smoothProgress,
    [0, 1],
    [0, 24],
  )
  const flameY = useTransform(smoothProgress, [0, 1], [0, 150])
  const flameOpacity = useTransform(
    smoothProgress,
    [0, 0.72, 1],
    [0.62, 0.4, 0.12],
  )

  const contentStyle = shouldReduceMotion
    ? undefined
    : { y: contentY, opacity: contentOpacity }
  const visualStyle = shouldReduceMotion ? undefined : { y: imageY }
  const mediaStyle = shouldReduceMotion
    ? undefined
    : { scale: imageScale }
  const badgeStyle = shouldReduceMotion
    ? undefined
    : { rotate: badgeRotate }
  const flameStyle = shouldReduceMotion
    ? undefined
    : { y: flameY, opacity: flameOpacity }

  return (
    <section
      ref={sectionRef}
      id="inicio"
      className={styles.hero}
      aria-labelledby="hero-title"
    >
      <motion.div
        className={styles.flameCanvas}
        style={flameStyle}
        aria-hidden="true"
      >
        <span className={`${styles.flame} ${styles.flameOne}`} />
        <span className={`${styles.flame} ${styles.flameTwo}`} />
        <span className={`${styles.flame} ${styles.flameThree}`} />
      </motion.div>

      <div className={styles.glow} aria-hidden="true" />

      <div className={`container ${styles.layout}`}>
        <motion.div className={styles.content} style={contentStyle}>
          <Reveal delay={0.08} duration={1.2}>
            <p className="eyebrow">{copy.hero.kicker}</p>

            <h1 id="hero-title" className={styles.title}>
              <span>{copy.hero.titleLead}</span>
              <span className={styles.titleAccent}>
                {copy.hero.titleAccent}
              </span>
            </h1>
          </Reveal>

          <Reveal delay={0.24} duration={1.15}>
            <p className={styles.description}>{copy.hero.description}</p>

            <div className={styles.actions}>
              <a className={styles.primaryAction} href="#concepto">
                <span>{copy.hero.primaryAction}</span>
                <span className={styles.actionArrow} aria-hidden="true">
                  ↘
                </span>
              </a>

              <a className={styles.secondaryAction} href="#menu">
                {copy.hero.secondaryAction}
              </a>
            </div>
          </Reveal>

          <div className={styles.metaRow}>
            <span>{copy.hero.status}</span>
            <span className={styles.metaLine} aria-hidden="true" />
            <a href="#concepto">{copy.hero.scrollLabel}</a>
          </div>
        </motion.div>

        <Reveal
          className={styles.visualReveal}
          direction="right"
          delay={0.14}
          duration={1.35}
        >
          <motion.div className={styles.visual} style={visualStyle}>
            <span className={styles.frameOrbit} aria-hidden="true" />

            <div className={styles.frameShell}>
              <figure className={styles.imageFrame}>
                <motion.video
                  ref={videoRef}
                  className={styles.video}
                  style={mediaStyle}
                  poster={heroImage}
                  autoPlay={!shouldReduceMotion}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label={copy.hero.imageAlt}
                >
                  <source src="/videos/fusion-hero.mp4" type="video/mp4" />
                </motion.video>

                <span className={styles.videoLabel} aria-hidden="true">
                  <span className={styles.videoDot} />
                  Fusión · Film 01
                </span>

                <span className={styles.filmGrain} aria-hidden="true" />
              </figure>

              <div className={styles.frameMeta} aria-hidden="true">
                <span>Est. 2026</span>
                <span className={styles.frameMetaLine} />
                <span>Creative cuisine</span>
              </div>
            </div>

            <motion.div
              className={styles.badge}
              style={badgeStyle}
              aria-hidden="true"
            >
              <span>{copy.hero.badgeTop}</span>
              <strong>F</strong>
              <span>{copy.hero.badgeBottom}</span>
            </motion.div>

            <span className={styles.visualIndex} aria-hidden="true">
              01 / 04
            </span>
          </motion.div>
        </Reveal>
      </div>

      <div className={styles.verticalLabel} aria-hidden="true">
        <span>FUSIÓN</span>
        <span>RESTAURANTE &amp; BAR</span>
      </div>
    </section>
  )
}

export default Hero
