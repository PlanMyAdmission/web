import type { StatsBlock } from '@/payload-types'
import styles from './styles.module.css'

export function StatsComponent({ stats }: StatsBlock) {
  return (
    <section className={styles.section} aria-label="Plan My Admission in numbers">
      <dl className={styles.grid}>
        {stats.map(({ id, value, label }) => (
          <div key={id}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
