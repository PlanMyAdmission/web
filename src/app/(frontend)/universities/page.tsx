import type { Metadata } from 'next'
import Link from 'next/link'

import { ButtonLink } from '@/components/ui/Button'
import { CTABanner } from '@/components/ui/CTABanner'
import { UniversityCard } from '@/components/UniversityCard'
import { PageHead } from '@/components/ui/PageHead'
import { getCountries, getUniversityPage } from '@/utilities/getUniversities'
import { UniversityFilters } from './UniversityFilters'
import styles from './styles.module.css'

const PER_PAGE = 24

type SearchParams = Promise<{
  q?: string
  country?: string
  max_tuition_usd?: string
  offset_id?: string
}>

export async function generateMetadata({
  searchParams,
}: {
  searchParams: SearchParams
}): Promise<Metadata> {
  const filtered = Object.keys(await searchParams).length > 0
  return {
    title: 'Explore universities abroad',
    description:
      'Search over 1,200 universities in the USA, UK, Canada, Australia, Germany and more. See locations, admission rates and tuition where official data exists.',
    alternates: { canonical: '/universities' },
    ...(filtered && { robots: { index: false, follow: true } }),
  }
}

export default async function UniversitiesPage({ searchParams }: { searchParams: SearchParams }) {
  const { q, country, max_tuition_usd, offset_id } = await searchParams
  const filters = {
    ...(q && { q }),
    ...(country && { country }),
    ...(max_tuition_usd && { max_tuition_usd }),
  }
  const [page, countries] = await Promise.all([
    getUniversityPage(
      new URLSearchParams({
        ...filters,
        ...(offset_id && { offset_id }),
        limit: String(PER_PAGE),
      }),
    ),
    getCountries(),
  ])
  const total = countries.reduce((sum, { universities }) => sum + universities, 0)

  return (
    <>
      <section className={styles.page}>
        <PageHead heading="Find the right university abroad">
          Search {total.toLocaleString('en-IN')} universities in {countries.length} countries.
          Admission rates and tuition are shown where official data is published.
        </PageHead>
        <UniversityFilters filters={filters} countries={countries} />
        {page && page.universities.length > 0 ? (
          <div className={styles.grid}>
            {page.universities.map((university) => (
              <UniversityCard key={university.id} university={university} />
            ))}
          </div>
        ) : (
          <div className={styles.empty}>
            <h2>Nothing matches these filters</h2>
            <p>Remove a filter or try a shorter name.</p>
            <ButtonLink href="/universities" variant="outline">
              Clear all filters
            </ButtonLink>
          </div>
        )}
        {(offset_id || page?.has_more) && (
          <nav className={styles.paging} aria-label="Pages">
            {offset_id && (
              <Link href={`/universities?${new URLSearchParams(filters)}`}>Back to the start</Link>
            )}
            {page?.next_offset_id && (
              <ButtonLink
                href={`/universities?${new URLSearchParams({ ...filters, offset_id: page.next_offset_id })}`}
                variant="secondary"
              >
                Show more
              </ButtonLink>
            )}
          </nav>
        )}
      </section>
      <CTABanner
        heading="Not sure which ones suit you?"
        subcopy="Answer a few questions and get a reach, target and safe shortlist in under two minutes."
        buttons={[
          { label: 'Find my matches', url: '/tools/university-match' },
          { label: 'Talk to an expert', url: '/contact' },
        ]}
      />
    </>
  )
}
