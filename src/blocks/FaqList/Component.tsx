import { FaqSection } from '@/components/ui/FaqSection'
import type { FaqListBlock } from '@/payload-types'

export function FaqListComponent({ heading, subcopy, questions }: FaqListBlock) {
  return <FaqSection heading={heading} subcopy={subcopy} questions={questions} />
}
