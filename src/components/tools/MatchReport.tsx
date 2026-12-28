'use client'

import { Printer } from 'lucide-react'

import { Button, ButtonLink } from '@/components/ui/Button'
import { Tag } from '@/components/ui/Tag'
import { bands, budgets, markScales } from '@/constants/match'
import { studentPortal } from '@/constants/studentPortal'
import type { Band, MatchInput, MatchRun } from '@/types/tools'
import { MatchCard } from './MatchCard'
import { PastRuns } from './PastRuns'
import styles from './Report.module.css'
import { RunLoading, RunMissing } from './RunStatus'
import { UnlockForm } from './UnlockForm'
import { useRun } from './useRun'

const bandNames = Object.keys(bands) as Band[]

const profileLine = (input: MatchInput) =>
  [
    input.field,
    input.countries.join(', '),
    input.intake,
    `${input.marks} ${markScales.find(({ value }) => value === input.marks_scale)?.short}`,
    `${budgets.find(({ value }) => value === input.budget)?.label} a year`,
  ].join(' · ')

export function MatchReport({ id }: { id: string }) {
  const { run, setRun, error } = useRun<MatchRun>(id)

  if (error) return <RunMissing message={error.message} href="/tools/university-match" />
  if (!run) return <RunLoading label="Opening your matches" />

  const { result, input, unlocked, owner } = run
  const total = bandNames.reduce((sum, band) => sum + result.counts[band], 0)

  return (
    <div className={styles.report} data-clarity-mask="true">
      <header className={styles.header}>
        <Tag tone="ai">AI matches</Tag>
        <h1>Your university matches</h1>
        {input && <p>{profileLine(input)}</p>}
        <div className={styles.actions}>
          {owner && (
            <ButtonLink
              href={`/tools/university-match?edit=${id}`}
              variant="secondary"
              size="small"
            >
              Edit my profile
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

      <section className={styles.panel}>
        <h2>
          {total} matches: {result.counts.reach} reach, {result.counts.target} target,{' '}
          {result.counts.safe} safe
        </h2>
        <p>{result.summary}</p>
      </section>

      {bandNames.map((band) => {
        const matches = result.matches.filter((match) => match.band === band)
        if (matches.length === 0) return null
        return (
          <section className={styles.group} key={band}>
            <h2>
              <Tag tone={bands[band].tone}>{bands[band].label}</Tag> {bands[band].meaning}
            </h2>
            {matches.map((match) => (
              <MatchCard key={match.university.id} match={match} />
            ))}
          </section>
        )
      })}

      {!unlocked && owner && (
        <UnlockForm<MatchRun>
          runId={id}
          heading={`See all ${total} matches`}
          description={`Your full shortlist opens right here, free: ${result.locked?.matches} more universities, why each one suits you, and what to check on its website.`}
          action="Open my full shortlist"
          onUnlock={setRun}
        />
      )}
      <section className={styles.portal}>
        <div>
          <h2>Look up courses at these universities</h2>
          <p>The course search is in the student portal. These matches stay on this site.</p>
        </div>
        <ButtonLink href={studentPortal.signUp} variant="secondary">
          Open the student portal
        </ButtonLink>
      </section>
      <p className={styles.small}>
        AI can be wrong, and this is not a promise of admission. Confirm fees, deadlines and entry
        requirements on each university&apos;s own website, or ask a counsellor to check your list.
      </p>
      <PastRuns tool="university_match" heading="Your past searches" />
    </div>
  )
}
