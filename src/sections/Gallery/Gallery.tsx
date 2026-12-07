import { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import Reveal from '../../components/Reveal/Reveal'
import useLanguage from '../../i18n/useLanguage'
import pokeImage from '../../assets/images/gallery/poke-bowl.jpeg'
import cutletImage from '../../assets/images/gallery/crispy-cutlet.jpeg'
import tunaImage from '../../assets/images/gallery/seared-tuna.jpeg'
import salmonImage from '../../assets/images/gallery/salmon-rolls.jpeg'
import shrimpImage from '../../assets/images/gallery/shrimp-skewers.jpeg'
import chalupasImage from '../../assets/images/gallery/fusion-chalupas.jpeg'
import makiImage from '../../assets/images/gallery/maki-selection.jpeg'
import gyozasImage from '../../assets/images/gallery/gyozas.jpeg'
import nigiriImage from '../../assets/images/gallery/nigiri-selection.jpeg'
import salmonFilletImage from '../../assets/images/gallery/salmon-fillet.jpeg'
import grilledCutImage from '../../assets/images/gallery/grilled-cut.jpeg'
import wholeFishImage from '../../assets/images/gallery/whole-fish.jpeg'
import mixedPokeImage from '../../assets/images/gallery/mixed-poke.jpeg'
import tropicalSkewersImage from '../../assets/images/gallery/tropical-skewers.jpeg'
import grilledFishImage from '../../assets/images/gallery/grilled-fish.jpeg'
import tunaTartareImage from '../../assets/images/gallery/tuna-tartare.jpeg'
import styles from './Gallery.module.css'

const images = [
  pokeImage, cutletImage, tunaImage, salmonImage, shrimpImage, chalupasImage,
  makiImage, gyozasImage, nigiriImage, salmonFilletImage, grilledCutImage,
  wholeFishImage, mixedPokeImage, tropicalSkewersImage, grilledFishImage,
  tunaTartareImage,
]

const featuredIndices = [15, 9, 3, 0]
const layouts = ['feature', 'portrait', 'compact', 'panorama'] as const

interface GalleryCardProps {
  index: number
  layoutIndex: number
  image: string
  title: string
  category: string
  alt: string
  viewLabel: string
  onSelect: (index: number) => void
}

function GalleryCard({ index, layoutIndex, image, title, category, alt, viewLabel, onSelect }: GalleryCardProps) {
  const cardRef = useRef<HTMLElement>(null)
  const shouldReduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  })
  const progress = useSpring(scrollYProgress, { stiffness: 36, damping: 25, mass: 1.05 })
  const direction = layoutIndex % 2 === 0 ? 1 : -1
  const imageY = useTransform(progress, [0, 1], ['-10%', '10%'])
  const imageScale = useTransform(progress, [0, 0.48, 1], [1.16, 1.03, 1.1])
  const cardY = useTransform(progress, [0, 0.5, 1], [layoutIndex % 2 === 0 ? 88 : 120, 0, layoutIndex % 2 === 0 ? -42 : -72])
  const cardX = useTransform(progress, [0, 0.42, 1], [direction * 68, 0, direction * -22])
  const cardRotate = useTransform(progress, [0, 0.46, 1], [direction * 1.8, 0, direction * -0.7])
  const cardOpacity = useTransform(progress, [0.02, 0.22, 0.92, 1], [0, 1, 1, 0.72])
  const frameClip = useTransform(progress, [0.02, 0.3], [
    layoutIndex % 2 === 0 ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)',
    'inset(0 0% 0 0)',
  ])
  const sweepX = useTransform(progress, [0.08, 0.38], ['-140%', '160%'])

  return (
    <motion.article
      ref={cardRef}
      className={`${styles.card} ${styles[layouts[layoutIndex]]}`}
      style={shouldReduceMotion ? undefined : { y: cardY, x: cardX, rotate: cardRotate, opacity: cardOpacity }}
    >
      <button className={styles.cardButton} type="button" onClick={() => onSelect(index)} aria-label={`${viewLabel}: ${title}`}>
        <motion.span className={styles.imageFrame} style={shouldReduceMotion ? undefined : { clipPath: frameClip }}>
          <motion.img
            src={image}
            alt={alt}
            loading="lazy"
            decoding="async"
            style={shouldReduceMotion ? undefined : { y: imageY, scale: imageScale }}
          />
          <span className={styles.imageOverlay} aria-hidden="true" />
          <motion.span className={styles.scrollSweep} style={shouldReduceMotion ? undefined : { x: sweepX }} aria-hidden="true" />
          <span className={styles.viewIcon} aria-hidden="true">↗</span>
        </motion.span>

        <span className={styles.cardMeta}>
          <span className={styles.number}>{String(index + 1).padStart(2, '0')}</span>
          <span>
            <strong>{title}</strong>
            <small>{category}</small>
          </span>
        </span>
      </button>
    </motion.article>
  )
}

function Gallery() {
  const sectionRef = useRef<HTMLElement>(null)
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [isGalleryOpen, setIsGalleryOpen] = useState(false)
  const shouldReduceMotion = useReducedMotion()
  const { copy } = useLanguage()
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] })
  const progress = useSpring(scrollYProgress, { stiffness: 30, damping: 24, mass: 1.15 })
  const marqueeX = useTransform(progress, [0, 1], ['7%', '-28%'])
  const introY = useTransform(progress, [0, 0.55], [72, -28])

  useEffect(() => {
    const hasOpenDialog = selectedIndex !== null || isGalleryOpen
    if (!hasOpenDialog) {
      document.body.style.removeProperty('overflow')
      return
    }

    document.body.style.overflow = 'hidden'
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      if (selectedIndex !== null) setSelectedIndex(null)
      else setIsGalleryOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.style.removeProperty('overflow')
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [isGalleryOpen, selectedIndex])

  const selectedItem = selectedIndex === null ? null : copy.gallery.items[selectedIndex]
  function openImage(index: number) {
    setIsGalleryOpen(false)
    setSelectedIndex(index)
  }

  return (
    <section ref={sectionRef} id="galeria" className={styles.gallery} aria-labelledby="gallery-title">
      <div className={styles.marquee} aria-hidden="true">
        <motion.span style={shouldReduceMotion ? undefined : { x: marqueeX }}>
          FUSIÓN · COCINA CREATIVA · FUSIÓN · COCINA CREATIVA
        </motion.span>
      </div>

      <div className="container">
        <motion.header className={styles.intro} style={shouldReduceMotion ? undefined : { y: introY }}>
          <Reveal duration={1.3} amount={0.25}>
            <p className={`eyebrow ${styles.eyebrow}`}>{copy.gallery.kicker}</p>
            <h2 id="gallery-title" className={styles.title}>
              <span>{copy.gallery.titleLead}</span>
              <span>{copy.gallery.titleAccent}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.14} direction="right" duration={1.2}>
            <p className={styles.description}>{copy.gallery.description}</p>
          </Reveal>
        </motion.header>

        <div className={styles.galleryGrid}>
          {featuredIndices.map((itemIndex, layoutIndex) => {
            const item = copy.gallery.items[itemIndex]
            return (
              <GalleryCard
                key={item.title}
                index={itemIndex}
                layoutIndex={layoutIndex}
                image={images[itemIndex]}
                title={item.title}
                category={item.category}
                alt={item.alt}
                viewLabel={copy.gallery.viewLabel}
                onSelect={setSelectedIndex}
              />
            )
          })}
        </div>

        <Reveal delay={0.08} duration={1.1}>
          <div className={styles.galleryCta}>
            <span>{copy.gallery.totalImagesLabel}</span>
            <button className={styles.openGalleryButton} type="button" onClick={() => setIsGalleryOpen(true)}>
              <span>{copy.gallery.openGalleryLabel}</span>
              <span aria-hidden="true">↗</span>
            </button>
          </div>
        </Reveal>
      </div>

      <AnimatePresence>
        {isGalleryOpen ? (
          <motion.div
            className={styles.galleryOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.45 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="full-gallery-title"
          >
            <motion.header
              className={styles.galleryOverlayHeader}
              initial={shouldReduceMotion ? undefined : { y: -28, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.65, delay: 0.08 }}
            >
              <div>
                <p>Fusión / Gallery</p>
                <h3 id="full-gallery-title">{copy.gallery.galleryOverlayTitle}</h3>
              </div>
              <p className={styles.galleryOverlayDescription}>{copy.gallery.galleryOverlayDescription}</p>
              <button className={styles.galleryClose} type="button" onClick={() => setIsGalleryOpen(false)} aria-label={copy.gallery.closeGalleryLabel}>
                <span>{copy.gallery.closeGalleryLabel}</span>
                <span aria-hidden="true">×</span>
              </button>
            </motion.header>

            <div className={styles.galleryOverlayScroll}>
              <motion.div
                className={styles.galleryOverlayGrid}
                initial="hidden"
                animate="visible"
                variants={{ hidden: {}, visible: { transition: { staggerChildren: shouldReduceMotion ? 0 : 0.045 } } }}
              >
                {copy.gallery.items.map((item, index) => (
                  <motion.button
                    className={styles.galleryThumb}
                    type="button"
                    key={item.title}
                    onClick={() => openImage(index)}
                    aria-label={`${copy.gallery.viewLabel}: ${item.title}`}
                    variants={{ hidden: { y: 28, opacity: 0 }, visible: { y: 0, opacity: 1 } }}
                    transition={{ duration: shouldReduceMotion ? 0 : 0.55 }}
                  >
                    <span className={styles.galleryThumbImage}>
                      <img src={images[index]} alt={item.alt} loading="lazy" decoding="async" />
                      <span aria-hidden="true">↗</span>
                    </span>
                    <span className={styles.galleryThumbMeta}>
                      <small>{String(index + 1).padStart(2, '0')}</small>
                      <strong>{item.title}</strong>
                      <em>{item.category}</em>
                    </span>
                  </motion.button>
                ))}
              </motion.div>
            </div>
          </motion.div>
        ) : null}

        {selectedItem && selectedIndex !== null ? (
          <motion.div
            className={styles.lightbox}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.45 }}
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.title}
            onClick={() => setSelectedIndex(null)}
          >
            <button className={styles.closeButton} type="button" onClick={() => setSelectedIndex(null)} aria-label={copy.gallery.closeLabel}>
              <span>{copy.gallery.closeLabel}</span>
              <span aria-hidden="true">×</span>
            </button>
            <motion.figure
              className={styles.lightboxFigure}
              initial={shouldReduceMotion ? undefined : { y: 55, scale: 0.96 }}
              animate={{ y: 0, scale: 1 }}
              exit={shouldReduceMotion ? undefined : { y: 35, scale: 0.98 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.65, ease: [0.2, 0.75, 0.2, 1] }}
              onClick={(event) => event.stopPropagation()}
            >
              <img src={images[selectedIndex]} alt={selectedItem.alt} />
              <figcaption>
                <span>{copy.gallery.imageCounter} / {String(selectedIndex + 1).padStart(2, '0')}</span>
                <strong>{selectedItem.title}</strong>
                <small>{selectedItem.category}</small>
              </figcaption>
            </motion.figure>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  )
}

export default Gallery
