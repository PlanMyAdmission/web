import { Icon } from '@/components/ui/Icon'
import { SectionHeading } from '@/components/ui/SectionHeading'
import type { StepsBlock } from '@/payload-types'
import styles from './styles.module.css'

export function StepsComponent({ heading, subcopy, steps }: StepsBlock) {
  return (
    <section className={styles.section} id="how-it-works">
      <div className={styles.wrap}>
        <SectionHeading heading={heading} subcopy={subcopy} />
        <ol className={styles.steps}>
          {steps.map(({ id, icon, title, description }, index) => (
            <li key={id}>
              <span className={styles.number} aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className={styles.card}>
                <span className={styles.icon}>
                  <Icon name={icon} size={26} />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
