import type { Band } from '@/types/tools'

export const matchLevels = [
  { value: 'undergraduate', label: 'Undergraduate' },
  { value: 'postgraduate', label: 'Postgraduate' },
  { value: 'mba', label: 'MBA' },
  { value: 'other', label: 'Other' },
] as const

export const markScales = [
  { value: 'cgpa_10', label: 'out of 10', short: '/ 10', max: 10 },
  { value: 'gpa_4', label: 'out of 4', short: '/ 4', max: 4 },
  { value: 'percentage', label: 'percent', short: '%', max: 100 },
] as const

export const englishTests = [
  { value: 'ielts', label: 'IELTS', max: 9 },
  { value: 'toefl', label: 'TOEFL', max: 120 },
  { value: 'pte', label: 'PTE', max: 90 },
  { value: 'duolingo', label: 'Duolingo', max: 160 },
] as const

export const budgets = [
  { value: 'up_to_20', label: 'Up to ₹20 lakh' },
  { value: '20_to_35', label: '₹20 to 35 lakh' },
  { value: '35_to_50', label: '₹35 to 50 lakh' },
  { value: 'above_50', label: 'Above ₹50 lakh' },
] as const

export const bands: Record<
  Band,
  { label: string; meaning: string; tone: 'coral' | 'warn' | 'ok' }
> = {
  reach: { label: 'Reach', meaning: 'A stretch, worth a try', tone: 'coral' },
  target: { label: 'Target', meaning: 'A good fit for you', tone: 'warn' },
  safe: { label: 'Safe', meaning: 'Likely to admit you', tone: 'ok' },
}
