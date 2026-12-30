export const documentTypes = [
  { value: 'statement_of_purpose', label: 'Statement of purpose', minWords: 300 },
  { value: 'personal_statement', label: 'Personal statement', minWords: 300 },
  { value: 'supplemental_essay', label: 'Supplemental essay', minWords: 100 },
  { value: 'personal_history', label: 'Personal history statement', minWords: 300 },
] as const

export const resumeTypes = [
  { value: 'resume', label: 'Resume or CV', minWords: 120 },
  { value: 'recommendation_letter', label: 'Letter of recommendation', minWords: 150 },
] as const

export const reviewTools = {
  essay_review: {
    endpoint: 'tools/essay',
    path: '/tools/document-review',
    types: documentTypes,
    linesHeading: 'Comments on your sentences',
    structureHeading: 'Structure, paragraph by paragraph',
    map: 'a map of every paragraph',
  },
  resume_review: {
    endpoint: 'tools/resume',
    path: '/tools/resume-review',
    types: resumeTypes,
    linesHeading: 'Comments on your lines',
    structureHeading: 'Section by section',
    map: 'notes on every section',
  },
} as const

export type ReviewTool = keyof typeof reviewTools

export const maxScore = 50

export const maxUploadBytes = 5 * 1024 * 1024
