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

const path = '/tools/interview-review'
const name = 'Free AI reviewer for visa and admission interviews'
const description =
  'Free feedback on a practice visa or university admission interview: upload a recording or paste the transcript, and get a score on ten criteria and the three fixes that matter most.'

export const metadata: Metadata = {
  title: name,
  description,
  alternates: { canonical: path },
}

const questions = [
  {
    question: 'How do I record a practice interview?',
    answer:
      'Ask a friend or family member to play the officer or panel and record it on your phone. A voice recording is best: it keeps the file small enough for a longer interview. Keep it under 15 MB, or paste the transcript instead.',
  },
  {
    question: 'What does the visa interview review check?',
    answer:
      'Ten things officers listen for: a clear study purpose, knowing your programme, your academic background, how your studies are funded, your ties to home, your career plan, consistent answers, short direct answers, a confident and genuine tone, and clear English.',
  },
  {
    question: 'What does the admission interview review check?',
    answer:
      'Why you chose the field and the programme, specific examples, subject knowledge, what you learned from your experiences, your goals, how you structure answers, how you engage with the interviewer, confidence, and clear English.',
  },
  {
    question: 'Does it judge my accent or how I look?',
    answer: 'No. It only reads what was said. Your accent, voice and appearance are never scored.',
  },
  {
    question: 'Will it write my answers for me?',
    answer:
      'No. Officers and panels notice rehearsed answers. It shows what was missing or unclear in each answer so you can say it better in your own words.',
  },
  {
    question: 'What happens to my recording?',
    answer:
      'It is written out by AI, and the recording and your result are kept for 90 days so you can come back to them, then deleted. Only your browser can open them, unless you share the link or ask a counsellor for help.',
  },
]

export default function InterviewPage() {
  return (
    <>
      <JsonLd data={webApplicationSchema({ name, description, path })} />
      <section className={styles.page}>
        <PageHead heading="Get feedback on your practice interview">
          Upload a recording of a mock visa or admission interview, or paste the transcript, and get
          a score on the ten things interviewers listen for, plus the three fixes that will help
          most.
        </PageHead>
        <Suspense>
          <EssayForm tool="interview_review" />
        </Suspense>
        <PastRuns tool="interview_review" heading="Your past reviews" />
      </section>
      <FaqSection heading="Interview review questions" questions={questions} />
      <CTABanner
        heading="Still working on your documents?"
        subcopy="Get free feedback on your SOP, resume or recommendation letter."
        buttons={[
          { label: 'Review my SOP', url: '/tools/document-review' },
          { label: 'Review my resume', url: '/tools/resume-review' },
        ]}
      />
    </>
  )
}
