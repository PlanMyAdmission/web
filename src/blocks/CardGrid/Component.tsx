import { Check } from 'lucide-react'

import { Icon } from '@/components/ui/Icon'
import { SectionHeading } from '@/components/ui/SectionHeading'
import type { CardGridBlock } from '@/payload-types'
import styles from './styles.module.css'

export function CardGridComponent({ heading, subcopy, shaded, cards }: CardGridBlock) {
  return (
    <section className={shaded ? styles.band : styles.section}>
      <div className={styles.wrap}>
        <SectionHeading heading={heading} subcopy={subcopy} centered />
        <ul className={styles.grid}>
          {cards.map(({ id, icon, title, description, points }) => (
            <li className={styles.card} key={id}>
              <span className={styles.icon}>
                <Icon name={icon} />
              </span>
              <h3>{title}</h3>
              <p>{description}</p>
              {points && points.length > 0 && (
                <ul className={styles.points}>
                  {points.map((point) => (
                    <li key={point.id}>
                      <Check size={16} strokeWidth={2.6} aria-hidden="true" />
                      {point.text}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
