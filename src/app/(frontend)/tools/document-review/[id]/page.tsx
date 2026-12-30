import type { Metadata } from 'next'
import { Suspense } from 'react'

import { EssayReport } from '@/components/tools/EssayReport'
import styles from '../../styles.module.css'

export const metadata: Metadata = {
  title: 'Your document review',
  robots: { index: false, follow: false },
  referrer: 'no-referrer',
}

export default async function EssayReportPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  return (
    <section className={styles.page}>
      <Suspense>
        <EssayReport id={id} tool="essay_review" />
      </Suspense>
    </section>
  )
}
