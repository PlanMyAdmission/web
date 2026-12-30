export type University = {
  id: string
  slug: string
  name: string
  country: string
  city: string | null
  kind: string | null
  website: string | null
  students: number | null
  acceptance_rate: number | null
  undergraduate_tuition_usd: number | null
  graduation_rate: number | null
  median_earnings_usd: number | null
  fields: string[]
  founded: number | null
  description: string | null
  photo_url: string | null
  photo_credit: string | null
  photo_page: string | null
  reference_url: string | null
  source: string
}

export type UniversityProfile = {
  known_for: { title: string; detail: string }[]
  academics: string
  campus: string
  student_life: string
  alumni: { name: string; known_for: string }[]
}

export type UniversityDetail = University & { profile: UniversityProfile | null }

export type UniversityPage = {
  universities: University[]
  has_more: boolean
  next_offset_id: string | null
}

export type Country = { name: string; universities: number }

type Run<Tool extends string, Input, Result> = {
  id: string
  tool: Tool
  status: string
  title: string
  overall: number | null
  unlocked: boolean
  created_at: string
  owner: boolean
  input: Input | null
  result: Result
  share_token: string | null
  expires_at: string
}

export type RunSummary = Pick<
  Run<'essay_review' | 'resume_review' | 'interview_review' | 'university_match', never, never>,
  'id' | 'tool' | 'title' | 'overall' | 'unlocked' | 'created_at'
>

export type EssayInput = {
  document_type: string
  university?: string
  programme?: string
  text: string
  words: number
}

export type EssayResult = {
  headline: string
  criteria: { key: string; label: string; score: number; reason?: string }[]
  fixes: {
    criterion: string
    label: string
    score: number
    quote: string | null
    suggestion: string
  }[]
  strengths?: string[]
  line_comments?: { quote: string; comment: string }[]
  generic_phrases?: { quote: string; why: string }[]
  structure?: { part: string; covers: string; suggestion: string }[]
  locked?: { strengths: number; line_comments: number; generic_phrases: number; structure: number }
}

export type EssayRun = Run<
  'essay_review' | 'resume_review' | 'interview_review',
  EssayInput,
  EssayResult
>

export type Band = 'reach' | 'target' | 'safe'

export type MatchInput = {
  level: string
  field: string
  countries: string[]
  intake: string
  marks: number
  marks_scale: string
  english_test?: string
  english_score?: number
  budget: string
  about?: string
}

export type Match = {
  band: Band
  university: Pick<
    University,
    | 'id'
    | 'slug'
    | 'name'
    | 'city'
    | 'country'
    | 'website'
    | 'acceptance_rate'
    | 'photo_url'
    | 'photo_credit'
  >
  tuition_usd: number | null
  look_for: string
  reason: string
  check: string
}

export type MatchResult = {
  summary: string
  counts: Record<Band, number>
  matches: Match[]
  locked?: { matches: number }
}

export type MatchRun = Run<'university_match', MatchInput, MatchResult>
