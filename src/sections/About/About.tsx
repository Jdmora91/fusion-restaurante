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
import tunaImage from '../../assets/images/seared-tuna.jpeg'
import detailImage from '../../assets/images/creative-main-dish.jpeg'
import styles from './About.module.css'

function About() {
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
      { threshold: 0.16 },
    )

    observer.observe(section)

    return () => observer.disconnect()
  }, [shouldReduceMotion])

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 34,
    damping: 24,
    mass: 1.15,
  })

  const mainImageY = useTransform(
    smoothProgress,
    [0, 1],
    ['-9%', '4%'],
  )
  const mainImageScale = useTransform(smoothProgress, [0, 0.42], [1.14, 1])
  const detailImageY = useTransform(
    smoothProgress,
    [0, 1],
    ['14%', '-14%'],
  )
  const contentY = useTransform(smoothProgress, [0, 1], [72, -28])
  const contentOpacity = useTransform(
    smoothProgress,
    [0.04, 0.24],
    [0.08, 1],
  )
  const visualX = useTransform(smoothProgress, [0.02, 0.3], [-88, 0])
  const visualRotate = useTransform(smoothProgress, [0.02, 0.32], [-3.5, 0])
  const visualOpacity = useTransform(
    smoothProgress,
    [0.02, 0.2],
    [0.1, 1],
  )
  const visualClipPath = useTransform(
    smoothProgress,
    [0.02, 0.3],
    [
      'polygon(0 0, 0 0, 0 100%, 0 100%)',
      'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
    ],
  )
  const sweepX = useTransform(smoothProgress, [0.06, 0.4], ['-120%', '135%'])
  const wordX = useTransform(smoothProgress, [0, 1], ['8%', '-8%'])

  const mainMediaStyle = shouldReduceMotion
    ? undefined
    : { y: mainImageY, scale: mainImageScale }
  const detailImageStyle = shouldReduceMotion
    ? undefined
    : { y: detailImageY }
  const contentStyle = shouldReduceMotion
    ? undefined
    : { y: contentY, opacity: contentOpacity }
  const visualStyle = shouldReduceMotion
    ? undefined
    : {
        x: visualX,
        rotate: visualRotate,
        opacity: visualOpacity,
        clipPath: visualClipPath,
      }
  const sweepStyle = shouldReduceMotion ? undefined : { x: sweepX }
  const wordStyle = shouldReduceMotion ? undefined : { x: wordX }

  return (
    <section
      ref={sectionRef}
      id="concepto"
      className={styles.about}
      aria-labelledby="about-title"
    >
      <motion.span
        className={styles.backgroundWord}
        style={wordStyle}
        aria-hidden="true"
      >
        FUSIÓN
      </motion.span>

      <div className={`container ${styles.layout}`}>
        <Reveal
          className={styles.visualReveal}
          direction="left"
          amount={0.24}
          duration={1.45}
        >
          <motion.div className={styles.visual} style={visualStyle}>
            <span className={styles.sectionNumber} aria-hidden="true">
              02
            </span>

            <div className={styles.mediaShell}>
              <figure className={styles.imageFrame}>
                <motion.video
                  ref={videoRef}
                  className={styles.image}
                  poster={tunaImage}
                  autoPlay={!shouldReduceMotion}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label={copy.about.imageAlt}
                  style={mainMediaStyle}
                >
                  <source src="/videos/fusion-fire.mp4" type="video/mp4" />
                </motion.video>

                <span className={styles.mediaLabel} aria-hidden="true">
                  <span>02</span>
                  Fire · Technique
                </span>

                <motion.span
                  className={styles.transitionSweep}
                  style={sweepStyle}
                  aria-hidden="true"
                />
              </figure>

              <span className={styles.mediaEdge} aria-hidden="true" />
            </div>

            <motion.figure
              className={styles.detailFrame}
              style={detailImageStyle}
            >
              <img
                src={detailImage}
                alt={copy.about.detailImageAlt}
                loading="lazy"
                decoding="async"
              />
            </motion.figure>

            <p className={styles.caption}>
              <span>{copy.about.captionBrand}</span>
              <span>{copy.about.captionConcept}</span>
            </p>
          </motion.div>
        </Reveal>

        <motion.div className={styles.content} style={contentStyle}>
          <Reveal delay={0.06} duration={1.2}>
            <p className={`eyebrow ${styles.eyebrow}`}>
              {copy.about.kicker}
            </p>

            <h2 id="about-title" className={styles.title}>
              {copy.about.title}
            </h2>
          </Reveal>

          <Reveal delay={0.16} duration={1.2}>
            <p className={styles.lead}>{copy.about.lead}</p>
            <p className={styles.description}>
              {copy.about.description}
            </p>
          </Reveal>
        </motion.div>

        <div className={styles.principles}>
          {copy.about.principles.map((principle, index) => (
            <Reveal
              key={principle.number}
              direction="right"
              amount={0.42}
              delay={index * 0.1}
              duration={1.25}
            >
              <article className={styles.principle}>
                <span className={styles.principleNumber}>
                  {principle.number}
                </span>
                <h3>{principle.label}</h3>
                <p>{principle.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
