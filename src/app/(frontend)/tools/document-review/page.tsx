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

const path = '/tools/document-review'
const name = 'Free AI reviewer for SOPs and essays'
const description =
  'Free feedback on your SOP, personal statement or supplemental essay: a score on ten criteria, the three fixes that matter most, and comments on your own sentences.'

export const metadata: Metadata = {
  title: name,
  description,
  alternates: { canonical: path },
}

const questions = [
  {
    question: 'Will the reviewer rewrite my SOP for me?',
    answer:
      'No. It scores your draft and shows you what to change, sentence by sentence. Many universities do not accept AI-written statements, so the words should stay yours.',
  },
  {
    question: 'What does the review check?',
    answer:
      'Ten things admissions teams look for: a clear purpose early on, evidence of preparation, what you learned from each experience, fit with the programme, your future plan, how you explain weak spots, showing rather than telling, structure and length, grammar, and your own voice.',
  },
  {
    question: 'How long should my statement of purpose be?',
    answer:
      "Follow the university's own limit first. If none is given, most SOPs are 800 to 1,000 words, or about two pages. The review flags drafts that run long or short.",
  },
  {
    question: 'What happens to my draft?',
    answer:
      'It is read by AI and kept for 90 days so you can come back to your result, then deleted. Only your browser can open it, unless you share the link or ask a counsellor for help.',
  },
]

export default function EssayPage() {
  return (
    <>
      <JsonLd data={webApplicationSchema({ name, description, path })} />
      <section className={styles.page}>
        <PageHead heading="Get feedback on your SOP or essay">
          Upload your draft and get a score on the ten things admissions teams look for, plus the
          three fixes that will raise it most. We never rewrite it for you.
        </PageHead>
        <Suspense>
          <EssayForm tool="essay_review" />
        </Suspense>
        <PastRuns tool="essay_review" heading="Your past reviews" />
      </section>
      <FaqSection heading="Document review questions" questions={questions} />
      <CTABanner
        heading="Still building your list?"
        subcopy="Get a reach, target and safe shortlist based on your marks and budget."
        buttons={[{ label: 'Find my matches', url: '/tools/university-match' }]}
      />
    </>
  )
}
