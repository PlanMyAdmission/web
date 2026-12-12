import { PayloadImage } from '@/components/PayloadImage'
import { Icon } from '@/components/ui/Icon'
import { SectionHeading } from '@/components/ui/SectionHeading'
import type { WhyChooseBlock } from '@/payload-types'
import styles from './styles.module.css'

export function WhyChooseComponent({ heading, subcopy, points, image }: WhyChooseBlock) {
  return (
    <section className={styles.section}>
      <div className={styles.wrap}>
        <div>
          <SectionHeading heading={heading} subcopy={subcopy} />
          <ul className={styles.points}>
            {points.map(({ id, icon, title, description }) => (
              <li key={id}>
                <span className={styles.icon}>
                  <Icon name={icon} />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.photo}>
          <PayloadImage media={image} sizes="(max-width: 900px) 100vw, 500px" />
        </div>
      </div>
    </section>
  )
}
