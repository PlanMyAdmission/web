import type { Metadata } from 'next'
import { Suspense } from 'react'

import { EssayReport } from '@/components/tools/EssayReport'
import styles from '../../styles.module.css'

export const metadata: Metadata = {
  title: 'Your interview review',
  robots: { index: false, follow: false },
  referrer: 'no-referrer',
}

export default async function InterviewReportPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  return (
    <section className={styles.page}>
      <Suspense>
        <EssayReport id={id} tool="interview_review" />
      </Suspense>
    </section>
  )
}
