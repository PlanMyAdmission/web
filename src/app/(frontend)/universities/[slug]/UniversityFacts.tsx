import { ButtonLink } from '@/components/ui/Button'
import type { University } from '@/types/tools'
import { conversionNote, dollars, inLakh, percent } from '@/utilities/formatters'
import styles from './styles.module.css'

const shareInWords = (rate: number) => {
  if (rate < 1) return 'Fewer than 1 in 100'
  if (rate < 10) return `About 1 in ${Math.round(100 / rate)}`
  if (rate >= 95) return 'Almost all'
  return `About ${Math.round(rate / 10)} in 10`
}

function factsOf(university: University) {
  const { acceptance_rate, undergraduate_tuition_usd, graduation_rate, students } = university
  const { median_earnings_usd } = university
  return [
    acceptance_rate !== null && {
      label: 'Admission rate',
      value: percent(acceptance_rate),
      meaning: `${shareInWords(acceptance_rate)} undergraduate applicants get in`,
      share: acceptance_rate,
    },
    undergraduate_tuition_usd !== null && {
      label: 'Undergraduate tuition',
      value: dollars(undergraduate_tuition_usd),
      meaning: `About ${inLakh(undergraduate_tuition_usd)} a year, before living costs`,
    },
    graduation_rate !== null && {
      label: 'Graduation rate',
      value: percent(graduation_rate),
      meaning: `${shareInWords(graduation_rate)} students finish their degree`,
      share: graduation_rate,
    },
    median_earnings_usd !== null && {
      label: 'Typical pay later',
      value: dollars(median_earnings_usd),
      meaning: 'Middle salary ten years after students started here',
    },
    students !== null && {
      label: 'Undergraduates',
      value: students.toLocaleString('en-IN'),
      meaning: 'Students studying for a first degree',
    },
  ].filter((fact) => fact !== false)
}

export function UniversityFacts({ university }: { university: University }) {
  const facts = factsOf(university)
  const { fields, source } = university

  return (
    <div className={styles.details}>
      <section>
        <h2>{facts.length > 0 ? 'The numbers, explained' : 'Fees and entry marks'}</h2>
        {facts.length > 0 ? (
          <dl className={styles.facts}>
            {facts.map(({ label, value, meaning, share }) => (
              <div className={styles.fact} key={label}>
                <dt>{label}</dt>
                <dd>
                  <b>{value}</b>
                  {share !== undefined && (
                    <span className={styles.bar} aria-hidden="true">
                      <i style={{ width: percent(share) }} />
                    </span>
                  )}
                  {meaning}
                </dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className={styles.pending}>
            Fees and entry requirements here depend on the course and change every year, so we only
            show figures we can verify. Check the course page on the official website, or ask a
            counsellor to find them for you.
          </p>
        )}
        {fields.length > 0 && (
          <>
            <h3>Most popular subjects</h3>
            <ul className={styles.tags}>
              {fields.map((field) => (
                <li key={field}>{field}</li>
              ))}
            </ul>
          </>
        )}
        {facts.length > 0 && (
          <p className={styles.note}>
            Source: {source}. Tuition is the undergraduate price for students from outside the
            state. Postgraduate fees differ. {conversionNote}.
          </p>
        )}
      </section>
      <aside className={styles.ask}>
        <h2>Is it right for you?</h2>
        <p>
          Get a free shortlist built from your marks and budget, or ask a counsellor about courses,
          entry marks and scholarships here.
        </p>
        <ButtonLink href="/tools/university-match" block>
          Check my chances
        </ButtonLink>
        <ButtonLink href="/contact" variant="ghost" block>
          Ask a counsellor
        </ButtonLink>
      </aside>
    </div>
  )
}
