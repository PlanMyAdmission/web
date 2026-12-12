export const noticeVersion = '2026-12'

export const studyLevels = [
  { value: 'undergraduate', label: 'Undergraduate' },
  { value: 'postgraduate', label: 'Postgraduate' },
  { value: 'mba', label: 'MBA' },
  { value: 'phd', label: 'PhD / Doctorate' },
  { value: 'diploma', label: 'Diploma' },
  { value: 'other', label: 'Not sure yet' },
] as const

export const destinations = [
  'United States',
  'United Kingdom',
  'Canada',
  'Australia',
  'Germany',
  'Ireland',
  'New Zealand',
  'France',
  'Netherlands',
  'Singapore',
  'Sweden',
] as const

export const undecided = 'Not sure yet'

export const dialCodes = ['+91', '+971', '+1', '+44', '+61', '+65', '+974', '+966', '+977'] as const
