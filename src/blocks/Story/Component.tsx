import { PayloadImage } from '@/components/PayloadImage'
import { SectionHeading } from '@/components/ui/SectionHeading'
import type { StoryBlock } from '@/payload-types'
import styles from './styles.module.css'

export function StoryComponent({ heading, paragraphs, image }: StoryBlock) {
  return (
    <section className={styles.section}>
      <div className={styles.wrap}>
        <div>
          <SectionHeading heading={heading} />
          <div className={styles.text}>
            {paragraphs.map(({ id, text }) => (
              <p key={id}>{text}</p>
            ))}
          </div>
        </div>
        <div className={styles.photo}>
          <PayloadImage media={image} sizes="(max-width: 980px) 100vw, 420px" />
        </div>
      </div>
    </section>
  )
}
