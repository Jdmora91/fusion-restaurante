import useLanguage from '../../i18n/useLanguage'
import styles from './ExperienceTicker.module.css'

function TickerGroup({ items }: { items: string[] }) {
  return (
    <span className={styles.group} aria-hidden="true">
      {items.map((item) => (
        <span className={styles.item} key={item}>
          <span>{item}</span>
          <span className={styles.spark} aria-hidden="true">✦</span>
        </span>
      ))}
    </span>
  )
}

function ExperienceTicker() {
  const { copy } = useLanguage()
  const reversedItems = [...copy.experienceTicker.items].reverse()

  return (
    <section className={styles.ticker} aria-label={copy.experienceTicker.label}>
      <p className={styles.accessibleText}>{copy.experienceTicker.items.join(' · ')}</p>

      <div className={`${styles.row} ${styles.primaryRow}`}>
        <div className={styles.track}>
          <TickerGroup items={copy.experienceTicker.items} />
          <TickerGroup items={copy.experienceTicker.items} />
        </div>
      </div>

      <div className={`${styles.row} ${styles.secondaryRow}`}>
        <div className={`${styles.track} ${styles.trackReverse}`}>
          <TickerGroup items={reversedItems} />
          <TickerGroup items={reversedItems} />
        </div>
      </div>

      <span className={styles.seal} aria-hidden="true">
        <span>F</span>
      </span>
    </section>
  )
}

export default ExperienceTicker
