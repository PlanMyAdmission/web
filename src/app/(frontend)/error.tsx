'use client'

import { captureException } from '@sentry/nextjs'
import { useEffect } from 'react'

import { Button } from '@/components/ui/Button'
import styles from './not-found.module.css'

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    captureException(error)
  }, [error])

  return (
    <section className={styles.nf}>
      <div>
        <h1>Something went wrong</h1>
        <p className={styles.sub}>This page did not load. Trying again usually fixes it.</p>
        <Button onClick={reset}>Try again</Button>
      </div>
    </section>
  )
}
