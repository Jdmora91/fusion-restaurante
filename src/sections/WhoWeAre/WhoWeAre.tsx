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
import portraitImage from '../../assets/images/chef/steven-plating.jpeg'
import kitchenImage from '../../assets/images/chef/steven-kitchen.jpeg'
import sushiImage from '../../assets/images/chef/steven-sushi.jpeg'
import styles from './WhoWeAre.module.css'

function WhoWeAre() {
  const sectionRef = useRef<HTMLElement>(null)
  const shouldReduceMotion = useReducedMotion()
  const { copy } = useLanguage()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const progress = useSpring(scrollYProgress, {
    stiffness: 32,
    damping: 24,
    mass: 1.2,
  })

  const portraitY = useTransform(progress, [0, 1], ['-7%', '7%'])
  const contentY = useTransform(progress, [0, 1], [80, -52])
  const kitchenY = useTransform(progress, [0, 1], [78, -76])
  const sushiY = useTransform(progress, [0, 1], [-38, 54])
  const wordX = useTransform(progress, [0, 1], ['8%', '-18%'])
  const lineScale = useTransform(progress, [0.08, 0.62], [0, 1])
  const portraitScale = useTransform(progress, [0.05, 0.55], [1.12, 1])
  const portraitClip = useTransform(
    progress,
    [0.04, 0.3],
    [
      'inset(0 0 100% 0 round 0.2rem)',
      'inset(0 0 0% 0 round 0.2rem)',
    ],
  )

  return (
    <section
      ref={sectionRef}
      id="quienes-somos"
      className={styles.section}
      aria-labelledby="who-title"
    >
      <motion.span
        className={styles.backgroundWord}
        style={shouldReduceMotion ? undefined : { x: wordX }}
        aria-hidden="true"
      >
        STEVEN
      </motion.span>

      <motion.span
        className={styles.progressLine}
        style={shouldReduceMotion ? undefined : { scaleY: lineScale }}
        aria-hidden="true"
      />

      <div className={`container ${styles.layout}`}>
        <div className={styles.visualColumn}>
          <motion.figure
            className={styles.portraitFrame}
            style={shouldReduceMotion ? undefined : { clipPath: portraitClip }}
          >
            <motion.img
              src={portraitImage}
              alt={copy.whoWeAre.portraitAlt}
              loading="lazy"
              decoding="async"
              style={
                shouldReduceMotion
                  ? undefined
                  : { y: portraitY, scale: portraitScale }
              }
            />
            <span className={styles.imageShade} aria-hidden="true" />
            <figcaption>
              <span>Fusión / Portrait 01</span>
              <span>Chef’s table</span>
            </figcaption>
          </motion.figure>

          <motion.figure
            className={`${styles.floatingFrame} ${styles.kitchenFrame}`}
            style={shouldReduceMotion ? undefined : { y: kitchenY }}
          >
            <img
              src={kitchenImage}
              alt={copy.whoWeAre.kitchenAlt}
              loading="lazy"
              decoding="async"
            />
          </motion.figure>

          <motion.figure
            className={`${styles.floatingFrame} ${styles.sushiFrame}`}
            style={shouldReduceMotion ? undefined : { y: sushiY }}
          >
            <img
              src={sushiImage}
              alt={copy.whoWeAre.sushiAlt}
              loading="lazy"
              decoding="async"
            />
          </motion.figure>

          <span className={styles.visualIndex} aria-hidden="true">
            03 / 05
          </span>
        </div>

        <motion.div
          className={styles.content}
          style={shouldReduceMotion ? undefined : { y: contentY }}
        >
          <Reveal duration={1.35} amount={0.2}>
            <p className="eyebrow">{copy.whoWeAre.kicker}</p>
            <h2 id="who-title" className={styles.title}>
              <span>{copy.whoWeAre.titleLead}</span>
              <span className={styles.titleAccent}>
                {copy.whoWeAre.titleAccent}
              </span>
            </h2>
          </Reveal>

          <Reveal delay={0.14} duration={1.3} amount={0.22}>
            <p className={styles.lead}>{copy.whoWeAre.lead}</p>
            <p className={styles.description}>
              {copy.whoWeAre.description}
            </p>
          </Reveal>

          <Reveal delay={0.22} direction="right" duration={1.2}>
            <div className={styles.signature}>
              <span className={styles.signatureMark}>SV</span>
              <span>
                <strong>{copy.whoWeAre.chefName}</strong>
                <small>{copy.whoWeAre.chefRole}</small>
              </span>
            </div>
          </Reveal>
        </motion.div>

        <div className={styles.values}>
          {copy.whoWeAre.values.map((value, index) => (
            <Reveal
              key={value.number}
              delay={index * 0.08}
              direction="right"
              duration={1.15}
              amount={0.35}
            >
              <article className={styles.value}>
                <span>{value.number}</span>
                <h3>{value.label}</h3>
                <p>{value.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhoWeAre
