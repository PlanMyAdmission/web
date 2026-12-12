import { SectionHeading } from '@/components/ui/SectionHeading'
import type { StudentStoriesBlock } from '@/payload-types'
import { StoryCard } from './StoryCard'
import styles from './styles.module.css'

export function StudentStoriesComponent({ heading, subcopy, stories }: StudentStoriesBlock) {
  return (
    <section className={styles.section}>
      <div className={styles.wrap}>
        <SectionHeading heading={heading} subcopy={subcopy} centered />
        <ul className={styles.track}>
          {stories.map((story) => (
            <li key={story.id}>
              <StoryCard story={story} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
