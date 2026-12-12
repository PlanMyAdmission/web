export const documentTypes = [
  { value: 'statement_of_purpose', label: 'Statement of purpose', minWords: 300 },
  { value: 'personal_statement', label: 'Personal statement', minWords: 300 },
  { value: 'supplemental_essay', label: 'Supplemental essay', minWords: 100 },
  { value: 'recommendation_letter', label: 'Letter of recommendation', minWords: 150 },
  { value: 'academic_cv', label: 'Academic CV', minWords: 150 },
  { value: 'personal_history', label: 'Personal history statement', minWords: 300 },
] as const

export const maxScore = 50

export const maxUploadBytes = 5 * 1024 * 1024
