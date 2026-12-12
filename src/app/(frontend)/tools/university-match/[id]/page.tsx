import type { Metadata } from 'next'
import { Suspense } from 'react'

import { MatchReport } from '@/components/tools/MatchReport'
import styles from '../../styles.module.css'

export const metadata: Metadata = {
  title: 'Your university matches',
  robots: { index: false, follow: false },
  referrer: 'no-referrer',
}

export default async function MatchReportPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  return (
    <section className={styles.page}>
      <Suspense>
        <MatchReport id={id} />
      </Suspense>
    </section>
  )
}
