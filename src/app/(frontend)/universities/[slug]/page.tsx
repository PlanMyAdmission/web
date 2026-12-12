import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { JsonLd } from '@/components/JsonLd'
import { FaqSection } from '@/components/ui/FaqSection'
import { breadcrumbSchema } from '@/seo/schema/breadcrumbs'
import { universitySchema } from '@/seo/schema/university'
import { getUniversity, isIndexed } from '@/utilities/getUniversities'
import { describeUniversity, questionsAbout } from './describeUniversity'
import { NearbyUniversities } from './NearbyUniversities'
import { UniversityFacts } from './UniversityFacts'
import { UniversityHeader } from './UniversityHeader'
import { UniversityProfile } from './UniversityProfile'
import styles from './styles.module.css'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const university = await getUniversity((await params).slug)
  if (!university) return {}
  const { name, slug, acceptance_rate } = university
  return {
    title:
      acceptance_rate === null ? `${name} for Indian students` : `${name}: fees and admission rate`,
    description: describeUniversity(university),
    alternates: { canonical: `/universities/${slug}` },
    ...(!isIndexed(university) && { robots: { index: false, follow: true } }),
  }
}

export default async function UniversityPage({ params }: Props) {
  const university = await getUniversity((await params).slug)
  if (!university) notFound()

  const { name, slug } = university

  return (
    <>
      <JsonLd data={universitySchema(university)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Universities', path: '/universities' },
          { name, path: `/universities/${slug}` },
        ])}
      />
      <UniversityHeader university={university} />
      <div className={styles.band}>
        <UniversityFacts university={university} />
      </div>
      {university.profile && <UniversityProfile name={name} profile={university.profile} />}
      <FaqSection heading={`Questions about ${name}`} questions={questionsAbout(university)} />
      <NearbyUniversities university={university} />
    </>
  )
}
