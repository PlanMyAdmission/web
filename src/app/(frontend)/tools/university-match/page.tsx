import type { Metadata } from 'next'
import { Suspense } from 'react'

import { JsonLd } from '@/components/JsonLd'
import { MatchForm } from '@/components/tools/MatchForm'
import { PastRuns } from '@/components/tools/PastRuns'
import { CTABanner } from '@/components/ui/CTABanner'
import { FaqSection } from '@/components/ui/FaqSection'
import { PageHead } from '@/components/ui/PageHead'
import { webApplicationSchema } from '@/seo/schema/webApplication'
import { upcomingIntakes } from '@/utilities/intakes'
import styles from '../styles.module.css'

const path = '/tools/university-match'
const name = 'AI university matchmaker'
const description =
  'Free university shortlist for Indian students: reach, target and safe universities in the USA, UK, Canada, Australia and more, based on your marks, budget and intake.'

export const metadata: Metadata = {
  title: name,
  description,
  alternates: { canonical: path },
}

const questions = [
  {
    question: 'What is the difference between reach, target and safe universities?',
    answer:
      'Reach universities usually admit students with a stronger profile than yours. Target universities often admit profiles like yours. Safe universities are likely to admit you. A good list has all three.',
  },
  {
    question: 'What details help find better matches?',
    answer:
      'Your marks with the scale, an English test score if you have one, your yearly budget, and any work, projects or backlogs. Adding your CV makes the reasons more specific.',
  },
  {
    question: 'How many universities should I apply to?',
    answer:
      'Most students apply to six to ten: two or three reach, three or four target and two or three safe. That keeps your chances high without giving up on your ambitious choices.',
  },
  {
    question: 'Where do the universities come from?',
    answer:
      'Our list covers more than 1,200 universities in 11 countries. Admission rates and tuition for US universities come from the US College Scorecard. For other countries, check fees and entry marks on the university website.',
  },
]

export default function MatchPage() {
  return (
    <>
      <JsonLd data={webApplicationSchema({ name, description, path })} />
      <section className={styles.page}>
        <PageHead heading="AI university matchmaker">
          Answer a few questions and get a balanced shortlist that students and parents can read
          together, with the reason behind every university.
        </PageHead>
        <Suspense>
          <MatchForm intakes={upcomingIntakes()} />
        </Suspense>
        <PastRuns tool="university_match" heading="Your past searches" />
      </section>
      <FaqSection heading="University matching questions" questions={questions} />
      <CTABanner
        heading="Working on your application?"
        subcopy="Get free feedback on your SOP, recommendation letter or academic CV."
        buttons={[{ label: 'Review my document', url: '/tools/document-review' }]}
      />
    </>
  )
}
