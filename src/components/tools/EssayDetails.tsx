import { reviewTools, type ReviewTool } from '@/constants/essay'
import type { EssayResult } from '@/types/tools'
import styles from './Report.module.css'

export function EssayDetails({ result, tool }: { result: EssayResult; tool: ReviewTool }) {
  const { linesHeading, structureHeading } = reviewTools[tool]
  const { strengths = [], line_comments = [], generic_phrases = [], structure = [] } = result

  return (
    <>
      {strengths.length > 0 && (
        <section className={styles.group}>
          <h2>What already works</h2>
          <ul className={styles.strengths}>
            {strengths.map((strength) => (
              <li key={strength}>{strength}</li>
            ))}
          </ul>
        </section>
      )}
      {line_comments.length > 0 && (
        <section className={styles.group}>
          <h2>{linesHeading}</h2>
          {line_comments.map(({ quote, comment }) => (
            <article className={styles.note} key={quote}>
              <blockquote>{quote}</blockquote>
              <p>{comment}</p>
            </article>
          ))}
        </section>
      )}
      {generic_phrases.length > 0 && (
        <section className={styles.group}>
          <h2>Phrases anyone could have written</h2>
          {generic_phrases.map(({ quote, why }) => (
            <article className={styles.note} key={quote}>
              <blockquote>{quote}</blockquote>
              <p>{why}</p>
            </article>
          ))}
        </section>
      )}
      {structure.length > 0 && (
        <section className={styles.group}>
          <h2>{structureHeading}</h2>
          {structure.map(({ part, covers, suggestion }) => (
            <article className={styles.note} key={part}>
              <h3>{part}</h3>
              <p>{covers}</p>
              <p>
                <strong>{suggestion}</strong>
              </p>
            </article>
          ))}
        </section>
      )}
    </>
  )
}
