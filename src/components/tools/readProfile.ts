import { text } from '@/components/forms/contact'
import { englishTests, markScales } from '@/constants/match'

export type ProfileErrors = Partial<
  Record<
    'field' | 'country' | 'second_country' | 'intake' | 'marks' | 'english_score' | 'file',
    string
  >
> & { form?: string }

export function readProfile(form: FormData) {
  const scale = markScales.find(({ value }) => value === text(form, 'marks_scale'))
  const test = englishTests.find(({ value }) => value === text(form, 'english_test'))
  const marks = Number(text(form, 'marks'))
  const score = Number(text(form, 'english_score'))
  const country = text(form, 'country')
  const second = text(form, 'second_country')
  const about = text(form, 'about')
  const errors: ProfileErrors = {}

  if (!text(form, 'field')) errors.field = 'Tell us the subject you want to study'
  if (!country) errors.country = 'Pick a country'
  if (second && second === country) errors.second_country = 'Pick a different second country'
  if (!text(form, 'intake')) errors.intake = 'Pick an intake, or choose not sure yet'
  if (!(marks > 0) || marks > (scale?.max ?? 0))
    errors.marks = `Enter your marks, up to ${scale?.max}`
  if (test && (!(score > 0) || score > test.max))
    errors.english_score = `Enter your ${test.label} score, up to ${test.max}`

  const body = {
    level: text(form, 'level'),
    field: text(form, 'field'),
    countries: [country, second].filter(Boolean),
    intake: text(form, 'intake'),
    marks,
    marks_scale: scale?.value,
    budget: text(form, 'budget'),
    about: about || undefined,
    ...(test && { english_test: test.value, english_score: score }),
  }

  return { errors, body }
}
