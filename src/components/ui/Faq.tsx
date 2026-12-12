import { ChevronDown } from 'lucide-react'

import { JsonLd } from '@/components/JsonLd'
import { faqSchema, type Question } from '@/seo/schema/faq'
import styles from './Faq.module.css'

export function Faq({ questions }: { questions: Question[] }) {
  return (
    <div className={styles.list}>
      <JsonLd data={faqSchema(questions)} />
      {questions.map(({ question, answer }) => (
        <details className={styles.item} key={question}>
          <summary>
            {question}
            <ChevronDown size={20} aria-hidden="true" />
          </summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  )
}
