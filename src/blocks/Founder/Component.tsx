import { PayloadImage } from '@/components/PayloadImage'
import type { FounderBlock } from '@/payload-types'
import styles from './styles.module.css'

export function FounderComponent({ heading, quote, name, role, image }: FounderBlock) {
  return (
    <section className={styles.section}>
      <div className={styles.panel}>
        <figure>
          <h2>{heading}</h2>
          <blockquote>{quote}</blockquote>
          <figcaption>
            <strong>{name}</strong>
            {role}
          </figcaption>
        </figure>
        <div className={styles.photo}>
          <PayloadImage media={image} sizes="(max-width: 980px) 100vw, 384px" />
        </div>
      </div>
    </section>
  )
}
