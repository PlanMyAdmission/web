import { RichText as LexicalRichText } from '@payloadcms/richtext-lexical/react'

import { Prose } from '@/components/ui/Prose'
import type { RichTextBlock } from '@/payload-types'
import styles from './styles.module.css'

export function RichTextComponent({ content }: RichTextBlock) {
  return (
    <section className={styles.section}>
      <Prose>
        <LexicalRichText data={content} />
      </Prose>
    </section>
  )
}
