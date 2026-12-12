import type { Question } from '@/seo/schema/faq'
import type { University } from '@/types/tools'
import { dollars, inLakh, percent, placeOf } from '@/utilities/formatters'

export function describeUniversity(university: University) {
  const { name, kind, acceptance_rate, undergraduate_tuition_usd } = university
  const intro = `${name} is a ${kind ? `${kind} ` : ''}university in ${placeOf(university)}.`

  return acceptance_rate !== null && undergraduate_tuition_usd !== null
    ? `${intro} It admits about ${percent(acceptance_rate)} of undergraduate applicants, and tuition for international undergraduates is about ${dollars(undergraduate_tuition_usd)} a year.`
    : intro
}

export function questionsAbout(university: University): Question[] {
  const { name, acceptance_rate, undergraduate_tuition_usd, website } = university
  const official = website ? ` on its official website, ${new URL(website).hostname}` : ''

  return [
    {
      question: `Where is ${name}?`,
      answer: `${name} is in ${placeOf(university)}.`,
    },
    {
      question: `How hard is it to get into ${name}?`,
      answer:
        acceptance_rate === null
          ? `It depends on the course. Check the entry requirements for Indian qualifications${official}, or use our free matchmaker to see how your marks compare.`
          : `${name} admits about ${percent(acceptance_rate)} of undergraduate applicants overall. Rates differ by course, and postgraduate admission is decided by each department.`,
    },
    {
      question: `How much does ${name} cost for international students?`,
      answer:
        undergraduate_tuition_usd === null
          ? `Fees depend on the course and change every year. You will find the current international fee for your course${official}. Add living costs, visa and health cover when you plan your budget.`
          : `Undergraduate tuition is about ${dollars(undergraduate_tuition_usd)} a year, roughly ${inLakh(undergraduate_tuition_usd)}, before scholarships. Living costs, visa and health cover are extra, and postgraduate fees differ by programme.`,
    },
    {
      question: `Can Plan My Admission help me apply to ${name}?`,
      answer:
        'Yes. A counsellor can check whether it suits your marks, budget and goals, and help with your SOP, application and visa. The first session is free.',
    },
  ]
}
