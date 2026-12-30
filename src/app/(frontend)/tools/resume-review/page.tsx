import type { Metadata } from 'next'
import { Suspense } from 'react'

import { JsonLd } from '@/components/JsonLd'
import { EssayForm } from '@/components/tools/EssayForm'
import { PastRuns } from '@/components/tools/PastRuns'
import { CTABanner } from '@/components/ui/CTABanner'
import { FaqSection } from '@/components/ui/FaqSection'
import { PageHead } from '@/components/ui/PageHead'
import { webApplicationSchema } from '@/seo/schema/webApplication'
import styles from '../styles.module.css'

const path = '/tools/resume-review'
const name = 'Free AI reviewer for resumes and LORs'
const description =
  'Free feedback on your resume, CV or letter of recommendation for university applications: a score on ten criteria, the three fixes that matter most, and comments on your own lines.'

export const metadata: Metadata = {
  title: name,
  description,
  alternates: { canonical: path },
}

const questions = [
  {
    question: 'What does the resume review check?',
    answer:
      'Ten things admissions teams look for: layout and length, education details, projects and research, results shown with numbers, work and internships, relevant skills, awards and activities, fit with your programme, clear and consistent bullets, and errors.',
  },
  {
    question: 'What does the LOR review check?',
    answer:
      'How well the recommender knows you, specific examples, how you compare with others, your ability, your character, fit with the programme, a clear endorsement, how credible the recommender sounds, tone and length, and errors.',
  },
  {
    question: 'Will it rewrite my resume or letter?',
    answer:
      "No. It scores your document and shows you what to change, line by line. A recommendation letter should be in your recommender's own words, and your resume should describe what you really did.",
  },
  {
    question: 'How long should a resume for a university application be?',
    answer:
      "Follow the university's own limit first. If none is given, one page is enough for most undergraduate applicants and one to two pages for postgraduate ones. The review flags resumes that run long.",
  },
  {
    question: 'What happens to my document?',
    answer:
      'It is read by AI and kept for 90 days so you can come back to your result, then deleted. Only your browser can open it, unless you share the link or ask a counsellor for help.',
  },
]

export default function ResumePage() {
  return (
    <>
      <JsonLd data={webApplicationSchema({ name, description, path })} />
      <section className={styles.page}>
        <PageHead heading="Get feedback on your resume or LOR">
          Upload your resume or recommendation letter and get a score on the ten things admissions
          teams look for, plus the three fixes that will raise it most. We never rewrite it for you.
        </PageHead>
        <Suspense>
          <EssayForm tool="resume_review" />
        </Suspense>
        <PastRuns tool="resume_review" heading="Your past reviews" />
      </section>
      <FaqSection heading="Resume and LOR review questions" questions={questions} />
      <CTABanner
        heading="Writing your SOP next?"
        subcopy="Get free feedback on your statement of purpose or essay."
        buttons={[{ label: 'Review my SOP', url: '/tools/document-review' }]}
      />
    </>
  )
}
