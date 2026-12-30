'use client'

import { Printer } from 'lucide-react'

import { Button, ButtonLink } from '@/components/ui/Button'
import { Tag } from '@/components/ui/Tag'
import { maxScore, reviewTools, type ReviewTool } from '@/constants/essay'
import type { EssayRun } from '@/types/tools'
import { longDate } from '@/utilities/formatters'
import { EssayDetails } from './EssayDetails'
import { PastRuns } from './PastRuns'
import styles from './Report.module.css'
import { RunLoading, RunMissing } from './RunStatus'
import { ScoreList } from './ScoreList'
import { UnlockForm } from './UnlockForm'
import { useRun } from './useRun'

export function EssayReport({ id, tool }: { id: string; tool: ReviewTool }) {
  const { path, map } = reviewTools[tool]
  const { run, setRun, error } = useRun<EssayRun>(id)

  if (error) return <RunMissing message={error.message} href={path} />
  if (!run) return <RunLoading label="Opening your review" />

  const { title, result, input, overall, created_at, unlocked, owner } = run
  const details = [
    input?.university,
    input?.programme,
    input && `${input.words} words`,
    longDate(created_at),
  ].filter(Boolean)

  return (
    <div className={styles.report} data-clarity-mask="true">
      <header className={styles.header}>
        <Tag tone="ai">AI review</Tag>
        <h1>{title}</h1>
        <p>{details.join(' · ')}</p>
        <div className={styles.actions}>
          {owner && (
            <ButtonLink href={`${path}?edit=${id}`} variant="secondary" size="small">
              Edit and review again
            </ButtonLink>
          )}
          <ButtonLink href="/contact" variant="outline" size="small">
            Ask a counsellor
          </ButtonLink>
          {unlocked && (
            <Button variant="secondary" size="small" onClick={() => window.print()}>
              <Printer size={16} aria-hidden="true" />
              Print or save as PDF
            </Button>
          )}
        </div>
      </header>

      <section className={styles.score}>
        <p
          className={styles.ring}
          style={{ '--filled': `${((overall ?? 0) / maxScore) * 100}%` } as React.CSSProperties}
        >
          <b>{overall}</b>
          <span>out of {maxScore}</span>
        </p>
        <div>
          <h2>{result.headline}</h2>
          <p>AI can be wrong. A counsellor can check this before you submit.</p>
        </div>
      </section>

      <ScoreList criteria={result.criteria} />

      <section className={styles.group}>
        <h2>Fix these three first</h2>
        {result.fixes.map(({ criterion, label, score, quote, suggestion }) => (
          <article className={styles.note} key={criterion}>
            <h3>
              {label} <span>{score} / 5</span>
            </h3>
            {quote && <blockquote>{quote}</blockquote>}
            <p>{suggestion}</p>
          </article>
        ))}
      </section>

      {unlocked ? (
        <EssayDetails result={result} tool={tool} />
      ) : (
        owner && (
          <UnlockForm<EssayRun>
            runId={id}
            heading="Open your full report"
            description={`It opens right here, free: ${result.locked?.line_comments} comments on your own sentences, ${result.locked?.generic_phrases} stock phrases to replace, and ${map}.`}
            action="Open my full report"
            onUnlock={setRun}
          />
        )
      )}
      <p className={styles.small}>
        This is feedback, not ghostwriting. Many universities do not accept AI-written statements,
        so we point out what to fix and you write it in your own words.
      </p>
      <PastRuns tool={tool} heading="Your past reviews" />
    </div>
  )
}
