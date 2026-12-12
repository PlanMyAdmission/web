import type { Question } from '@/seo/schema/faq'
import { Faq } from './Faq'
import styles from './FaqSection.module.css'
import { SectionHeading } from './SectionHeading'

export function FaqSection({
  heading,
  subcopy,
  questions,
}: {
  heading: string
  subcopy?: string | null
  questions: Question[]
}) {
  return (
    <section className={styles.section}>
      <div className={styles.wrap}>
        <SectionHeading heading={heading} subcopy={subcopy} centered />
        <div className={styles.questions}>
          <Faq questions={questions} />
        </div>
      </div>
    </section>
  )
}
