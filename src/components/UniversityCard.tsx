import { MapPin } from 'lucide-react'
import Link from 'next/link'

import type { University } from '@/types/tools'
import { dollars, percent, placeOf } from '@/utilities/formatters'
import styles from './UniversityCard.module.css'
import { UniversityPhoto } from './UniversityPhoto'

export function UniversityCard({ university }: { university: University }) {
  const { slug, name, description, founded, acceptance_rate, undergraduate_tuition_usd } =
    university
  const facts = [
    acceptance_rate !== null && { label: 'Admits', value: percent(acceptance_rate) },
    undergraduate_tuition_usd !== null && {
      label: 'Tuition a year',
      value: dollars(undergraduate_tuition_usd),
    },
    founded !== null && { label: 'Founded', value: String(founded) },
  ].filter((fact) => fact !== false)

  return (
    <article className={styles.card}>
      <div className={styles.photo}>
        <UniversityPhoto university={university} sizes="(max-width: 760px) 100vw, 400px" />
      </div>
      <div className={styles.body}>
        <h3>
          <Link href={`/universities/${slug}`}>{name}</Link>
        </h3>
        <p className={styles.place}>
          <MapPin size={14} aria-hidden="true" />
          {placeOf(university)}
        </p>
        {description && <p className={styles.description}>{description}</p>}
        {facts.length > 0 && (
          <dl className={styles.facts}>
            {facts.map(({ label, value }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </article>
  )
}
