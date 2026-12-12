import type { EssayResult } from '@/types/tools'
import styles from './Report.module.css'

const tone = (score: number) => (score >= 4 ? 'high' : score === 3 ? 'mid' : 'low')

export function ScoreList({ criteria }: { criteria: EssayResult['criteria'] }) {
  return (
    <section className={styles.panel}>
      <h2>Score by criterion</h2>
      <ul className={styles.criteria}>
        {criteria.map(({ key, label, score, reason }) => (
          <li key={key}>
            <p>
              {label}
              <b>{score} / 5</b>
            </p>
            <span className={styles.bar} data-tone={tone(score)}>
              <i style={{ width: `${score * 20}%` }} />
            </span>
            {reason && <p className={styles.reason}>{reason}</p>}
          </li>
        ))}
      </ul>
    </section>
  )
}
