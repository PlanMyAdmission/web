import type { ReactNode } from 'react'

import { Prose } from '@/components/ui/Prose'
import { slugifyHeading } from '@/utilities/headings'
import styles from './LegalPage.module.css'

type LegalBlock = { text: string; term?: string } | { list: string[] } | { body: ReactNode }

export type LegalSection = { heading: string; blocks: LegalBlock[] }

function Block({ block }: { block: LegalBlock }) {
  if ('list' in block)
    return (
      <ul>
        {block.list.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    )

  if ('body' in block) return block.body

  return (
    <p>
      {block.term && <strong>{block.term}: </strong>}
      {block.text}
    </p>
  )
}

export function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: string
  updated: string
  intro: string[]
  sections: LegalSection[]
}) {
  return (
    <div className={styles.page}>
      <h1>{title}</h1>
      <p className={styles.updated}>Last updated {updated}</p>
      <Prose>
        {intro.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        {sections.map(({ heading, blocks }) => (
          <section key={heading} aria-labelledby={slugifyHeading(heading)}>
            <h2 id={slugifyHeading(heading)}>{heading}</h2>
            {blocks.map((block, index) => (
              <Block key={index} block={block} />
            ))}
          </section>
        ))}
      </Prose>
    </div>
  )
}
