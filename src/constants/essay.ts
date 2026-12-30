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

export const interviewTypes = [
  { value: 'visa', label: 'Visa interview', minWords: 100 },
  { value: 'admission', label: 'Admission interview', minWords: 100 },
] as const

export const uploadKinds = {
  document: {
    extensions: ['pdf', 'docx'],
    maxBytes: 5 * 1024 * 1024,
    label: 'Or upload a PDF or Word file',
    hint: 'PDF or .docx, up to 5 MB',
    wrongType: 'Choose a PDF or a Word file (.docx)',
    tooBig: 'Choose a file under 5 MB',
  },
  recording: {
    extensions: ['mp3', 'm4a', 'wav', 'webm', 'mp4', 'mov'],
    maxBytes: 15 * 1024 * 1024,
    label: 'Or upload a recording',
    hint: 'Audio or video (MP3, M4A, WAV, WebM, MP4 or MOV), up to 15 MB. A voice recording fits a longer interview.',
    wrongType: 'Choose an audio or video file (MP3, M4A, WAV, WebM, MP4 or MOV)',
    tooBig: 'Choose a recording under 15 MB',
  },
} as const

export type UploadKind = keyof typeof uploadKinds

const ghostwritingNote =
  'This is feedback, not ghostwriting. Many universities do not accept AI-written statements, so we point out what to fix and you write it in your own words.'

export const reviewTools = {
  essay_review: {
    endpoint: 'tools/essay',
    path: '/tools/document-review',
    types: documentTypes,
    upload: 'document',
    pasteLabel: 'Paste your text',
    busyLabel: 'Reading your document, about 20 seconds',
    linesHeading: 'Comments on your sentences',
    structureHeading: 'Structure, paragraph by paragraph',
    map: 'a map of every paragraph',
    note: ghostwritingNote,
  },
  resume_review: {
    endpoint: 'tools/resume',
    path: '/tools/resume-review',
    types: resumeTypes,
    upload: 'document',
    pasteLabel: 'Paste your text',
    busyLabel: 'Reading your document, about 20 seconds',
    linesHeading: 'Comments on your lines',
    structureHeading: 'Section by section',
    map: 'notes on every section',
    note: ghostwritingNote,
  },
  interview_review: {
    endpoint: 'tools/interview',
    path: '/tools/interview-review',
    types: interviewTypes,
    upload: 'recording',
    pasteLabel: 'Paste the transcript',
    busyLabel: 'Listening to your interview, up to a minute',
    linesHeading: 'Comments on your answers',
    structureHeading: 'Question by question',
    map: 'notes on every question',
    note: 'This is feedback, not a script. Officers and panels notice rehearsed answers, so we point out what to improve and you say it in your own words.',
  },
} as const

export type ReviewTool = keyof typeof reviewTools

export const maxScore = 50
