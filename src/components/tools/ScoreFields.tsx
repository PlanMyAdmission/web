import { Field } from '@/components/forms/Field'
import formStyles from '@/components/forms/forms.module.css'
import { englishTests, markScales } from '@/constants/match'
import type { MatchInput } from '@/types/tools'
import styles from './ToolForm.module.css'

type Props = { start: MatchInput | null; error?: string }

export function MarksField({ start, error }: Props) {
  return (
    <Field
      name="marks"
      label="Your marks"
      hint="CGPA or percentage, as on your marksheet"
      error={error}
    >
      <div className={styles.pair}>
        <input
          className={formStyles.input}
          id="marks"
          name="marks"
          inputMode="decimal"
          placeholder="8.2"
          defaultValue={start?.marks}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'marks-error' : 'marks-hint'}
        />
        <select
          className={formStyles.input}
          name="marks_scale"
          aria-label="Marks scale"
          defaultValue={start?.marks_scale}
        >
          {markScales.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>
    </Field>
  )
}

export function EnglishField({ start, error }: Props) {
  return (
    <Field name="english_score" label="English test" error={error} optional>
      <div className={styles.pair}>
        <input
          className={formStyles.input}
          id="english_score"
          name="english_score"
          inputMode="decimal"
          placeholder="Score"
          defaultValue={start?.english_score}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'english_score-error' : undefined}
        />
        <select
          className={formStyles.input}
          name="english_test"
          aria-label="English test"
          defaultValue={start?.english_test ?? ''}
        >
          <option value="">Not taken</option>
          {englishTests.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>
    </Field>
  )
}
