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
import aerialImage from '../../assets/images/location/fusion-aerial.jpeg'
import exteriorImage from '../../assets/images/location/fusion-exterior.jpeg'
import styles from './Visit.module.css'

const mapsUrl = 'https://maps.app.goo.gl/Zxq9UmnjZxNVao8Y8'
const mapEmbedUrl =
  'https://www.google.com/maps?q=9.0808814,-83.6634834&z=16&output=embed'

function Visit() {
  const sectionRef = useRef<HTMLElement>(null)
  const shouldReduceMotion = useReducedMotion()
  const { copy } = useLanguage()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const progress = useSpring(scrollYProgress, {
    stiffness: 30,
    damping: 24,
    mass: 1.2,
  })

  const aerialY = useTransform(progress, [0, 0.72], ['-10%', '8%'])
  const aerialScale = useTransform(progress, [0.05, 0.52], [1.14, 1.02])
  const contentY = useTransform(progress, [0, 0.65], [92, -38])
  const exteriorY = useTransform(progress, [0, 1], [110, -96])
  const lineScale = useTransform(progress, [0.05, 0.44], [0, 1])
  const coordinatesX = useTransform(progress, [0, 1], ['12%', '-16%'])

  return (
    <section
      ref={sectionRef}
      id="contacto"
      className={styles.visit}
      aria-labelledby="visit-title"
    >
      <div className={styles.hero}>
        <motion.img
          className={styles.aerialImage}
          src={aerialImage}
          alt={copy.visit.aerialAlt}
          loading="lazy"
          decoding="async"
          style={
            shouldReduceMotion
              ? undefined
              : { y: aerialY, scale: aerialScale }
          }
        />
        <span className={styles.heroShade} aria-hidden="true" />
        <span className={styles.filmGrain} aria-hidden="true" />

        <div className={`container ${styles.heroInner}`}>
          <motion.div
            className={styles.heroContent}
            style={shouldReduceMotion ? undefined : { y: contentY }}
          >
            <Reveal duration={1.35} amount={0.2}>
              <p className="eyebrow">{copy.visit.kicker}</p>
              <h2 id="visit-title" className={styles.title}>
                <span>{copy.visit.titleLead}</span>
                <span>{copy.visit.titleAccent}</span>
              </h2>
            </Reveal>

            <Reveal delay={0.16} duration={1.25}>
              <p className={styles.description}>{copy.visit.description}</p>
            </Reveal>
          </motion.div>

          <motion.figure
            className={styles.exteriorFrame}
            style={shouldReduceMotion ? undefined : { y: exteriorY }}
          >
            <img
              src={exteriorImage}
              alt={copy.visit.exteriorAlt}
              loading="lazy"
              decoding="async"
            />
            <figcaption>
              <span>Fusión / Ojochal</span>
              <span>09°04′51″ N</span>
            </figcaption>
          </motion.figure>

          <motion.span
            className={styles.verticalLine}
            style={shouldReduceMotion ? undefined : { scaleY: lineScale }}
            aria-hidden="true"
          />
        </div>
      </div>

      <div className={styles.detailsSection}>
        <motion.p
          className={styles.coordinates}
          style={shouldReduceMotion ? undefined : { x: coordinatesX }}
          aria-hidden="true"
        >
          OJOCHAL · COSTA RICA · SOUTH PACIFIC · 9.0808814 / -83.6634834
        </motion.p>

        <div className={`container ${styles.detailsGrid}`}>
          <Reveal
            className={styles.mapReveal}
            direction="left"
            duration={1.4}
            amount={0.2}
          >
            <div className={styles.mapFrame}>
              <iframe
                src={mapEmbedUrl}
                title={copy.visit.mapTitle}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <a
                className={styles.mapAction}
                href={mapsUrl}
                target="_blank"
                rel="noreferrer"
              >
                <span>{copy.visit.directionsAction}</span>
                <span aria-hidden="true">↗</span>
              </a>
              <span className={styles.mapIndex} aria-hidden="true">
                05 / LOCATION
              </span>
            </div>
          </Reveal>

          <div className={styles.information}>
            <Reveal direction="right" duration={1.25} amount={0.25}>
              <div className={styles.infoBlock}>
                <span className={styles.infoNumber}>01</span>
                <div>
                  <p className={styles.infoLabel}>{copy.visit.addressLabel}</p>
                  <address>
                    <strong>{copy.visit.address}</strong>
                    <span>{copy.visit.addressDetail}</span>
                  </address>
                </div>
              </div>
            </Reveal>

            <Reveal direction="right" delay={0.08} duration={1.25}>
              <div className={styles.infoBlock}>
                <span className={styles.infoNumber}>02</span>
                <div>
                  <p className={styles.infoLabel}>{copy.visit.hoursLabel}</p>
                  <strong>{copy.visit.hoursValue}</strong>
                  <span>{copy.visit.hoursNote}</span>
                </div>
              </div>
            </Reveal>

            <Reveal direction="right" delay={0.16} duration={1.25}>
              <div className={styles.infoBlock}>
                <span className={styles.infoNumber}>03</span>
                <div>
                  <p className={styles.infoLabel}>{copy.visit.phoneLabel}</p>
                  <a className={styles.phone} href="tel:+50685193680">
                    {copy.visit.phoneValue}
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.24} duration={1.2}>
              <div className={styles.actions}>
                <a
                  className={styles.primaryAction}
                  href={mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>{copy.visit.directionsAction}</span>
                  <span aria-hidden="true">↗</span>
                </a>
                <a className={styles.secondaryAction} href="tel:+50685193680">
                  {copy.visit.callAction}
                </a>
              </div>
            </Reveal>
          </div>
        </div>

        <div className={`container ${styles.footer}`}>
          <span>FUSIÓN</span>
          <span>{copy.visit.locationNote}</span>
          <span>RESTAURANTE &amp; BAR</span>
        </div>
      </div>
    </section>
  )
}

export default Visit
