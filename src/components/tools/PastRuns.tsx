'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

import type { RunSummary } from '@/types/tools'
import { getBackend } from '@/utilities/backend'
import { shortDate } from '@/utilities/formatters'
import styles from './PastRuns.module.css'

const SHOWN = 5

const toolPaths = {
  essay_review: '/tools/document-review',
  resume_review: '/tools/resume-review',
  interview_review: '/tools/interview-review',
  university_match: '/tools/university-match',
}

export function PastRuns({ tool, heading }: { tool: RunSummary['tool']; heading: string }) {
  const [runs, setRuns] = useState<RunSummary[]>([])

  useEffect(() => {
    let current = true
    getBackend<{ runs: RunSummary[] }>(`tools/runs?tool=${tool}&limit=${SHOWN}`).then(
      ({ data }) => {
        if (current && data) setRuns(data.runs)
      },
    )
    return () => {
      current = false
    }
  }, [tool])

  if (runs.length === 0) return null

  return (
    <section className={styles.past}>
      <h2>{heading}</h2>
      <ul className={styles.runs}>
        {runs.map(({ id, title, overall, created_at }) => (
          <li key={id}>
            <Link href={`${toolPaths[tool]}/${id}`}>
              <strong>{title}</strong>
              <span>{shortDate(created_at)}</span>
              {overall !== null && <b>{overall}/50</b>}
            </Link>
          </li>
        ))}
      </ul>
      <p>Only this browser can see these. They are deleted after 90 days.</p>
    </section>
  )
}
