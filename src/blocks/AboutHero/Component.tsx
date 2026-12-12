import { Check } from 'lucide-react'

import { PayloadImage } from '@/components/PayloadImage'
import type { AboutHeroBlock } from '@/payload-types'
import styles from './styles.module.css'

export function AboutHeroComponent({ heading, highlight, subcopy, badges, image }: AboutHeroBlock) {
  return (
    <section className={styles.section}>
      <div className={styles.wrap}>
        <div>
          <h1>
            {heading} {highlight && <span>{highlight}</span>}
          </h1>
          {subcopy && <p className={styles.lead}>{subcopy}</p>}
          <ul className={styles.badges}>
            {badges?.map(({ id, label }) => (
              <li key={id}>
                <Check size={15} strokeWidth={2.6} aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.photo}>
          <PayloadImage media={image} sizes="(max-width: 980px) 100vw, 620px" priority />
        </div>
      </div>
    </section>
  )
}
