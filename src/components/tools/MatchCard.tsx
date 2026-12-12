import Link from 'next/link'

import { UniversityPhoto } from '@/components/UniversityPhoto'
import type { Match } from '@/types/tools'
import { dollars, percent, placeOf } from '@/utilities/formatters'
import styles from './MatchCard.module.css'

export function MatchCard({ match }: { match: Match }) {
  const { university, tuition_usd, look_for, reason, check } = match
  const facts = [
    placeOf(university),
    university.acceptance_rate !== null && `admits ${percent(university.acceptance_rate)} overall`,
    tuition_usd !== null && `${dollars(tuition_usd)} tuition a year`,
  ].filter(Boolean)

  return (
    <article className={styles.card}>
      <div className={styles.photo}>
        <UniversityPhoto university={university} sizes="(max-width: 560px) 100vw, 200px" />
      </div>
      <div>
        <h3>
          <Link href={`/universities/${university.slug}`}>{university.name}</Link>
        </h3>
        <p className={styles.facts}>{facts.join(' · ')}</p>
        <p>
          <strong>Look for:</strong> {look_for}
        </p>
        <p>{reason}</p>
        <p>
          <strong>Check:</strong> {check}
        </p>
      </div>
    </article>
  )
}
