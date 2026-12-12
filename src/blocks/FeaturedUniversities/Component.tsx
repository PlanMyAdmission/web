import { UniversityCard } from '@/components/UniversityCard'
import { ButtonLink } from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/SectionHeading'
import type { FeaturedUniversitiesBlock } from '@/payload-types'
import { getUniversity } from '@/utilities/getUniversities'
import styles from './styles.module.css'

export async function FeaturedUniversitiesComponent({
  heading,
  subcopy,
  universities,
}: FeaturedUniversitiesBlock) {
  const found = await Promise.all(universities.map(({ slug }) => getUniversity(slug)))
  const shown = found.filter((university) => university !== null)
  if (shown.length === 0) return null

  return (
    <section className={styles.section}>
      <div className={styles.wrap}>
        <SectionHeading heading={heading} subcopy={subcopy} />
        <div className={styles.grid}>
          {shown.map((university) => (
            <UniversityCard key={university.id} university={university} />
          ))}
        </div>
        <div className={styles.more}>
          <ButtonLink href="/universities" variant="outline" arrow>
            Explore more universities
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
