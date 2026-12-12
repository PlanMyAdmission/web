import { UniversityCard } from '@/components/UniversityCard'
import type { University } from '@/types/tools'
import { getUniversityPage } from '@/utilities/getUniversities'
import styles from './styles.module.css'

const SHOWN = 3

export async function NearbyUniversities({ university }: { university: University }) {
  const { slug, city, country } = university
  const region = city?.split(', ').at(-1)
  const search = (filters: Record<string, string>) =>
    getUniversityPage(new URLSearchParams({ country, limit: '12', ...filters }))

  const local = region ? await search({ q: region }) : null
  const others = (local?.universities ?? []).filter((other) => other.slug !== slug)
  if (others.length === 0) return null

  return (
    <section className={styles.nearby}>
      <h2>Nearby universities</h2>
      <div className={styles.cards}>
        {others.slice(0, SHOWN).map((other) => (
          <UniversityCard key={other.id} university={other} />
        ))}
      </div>
    </section>
  )
}
