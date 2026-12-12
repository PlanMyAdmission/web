import { RichText, type JSXConvertersFunction } from '@payloadcms/richtext-lexical/react'

import { ButtonLink } from '@/components/ui/Button'
import { Faq } from '@/components/ui/Faq'
import { Prose } from '@/components/ui/Prose'
import type { Post } from '@/payload-types'
import { headingText, sectionsOf, slugifyHeading } from '@/utilities/headings'
import styles from './styles.module.css'

const converters: JSXConvertersFunction = ({ defaultConverters }) => ({
  ...defaultConverters,
  heading: ({ node, nodesToJSX }) => {
    const Tag = node.tag
    return <Tag id={slugifyHeading(headingText(node))}>{nodesToJSX({ nodes: node.children })}</Tag>
  },
})

export function PostBody({ post }: { post: Post }) {
  const sections = sectionsOf(post.content)

  return (
    <div className={styles.layout}>
      <div>
        {post.content && (
          <Prose>
            <RichText data={post.content} converters={converters} />
          </Prose>
        )}
        {post.faqs && post.faqs.length > 0 && (
          <section className={styles.faqs}>
            <h2>Common questions</h2>
            <Faq questions={post.faqs} />
          </section>
        )}
        {post.sources && post.sources.length > 0 && (
          <section className={styles.sources}>
            <h2>Sources</h2>
            <ul>
              {post.sources.map(({ id, title, url }) => (
                <li key={id}>
                  <a href={url} target="_blank" rel="noopener noreferrer">
                    {title}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
      <aside className={styles.aside}>
        {sections.length > 1 && (
          <nav className={styles.contents} aria-label="On this page">
            <h2>On this page</h2>
            <ol>
              {sections.map((section) => (
                <li key={section}>
                  <a href={`#${slugifyHeading(section)}`}>{section}</a>
                </li>
              ))}
            </ol>
          </nav>
        )}
        <div className={styles.tool}>
          <h2>Check your draft for free</h2>
          <p>Get a score on ten criteria and the three fixes that matter most.</p>
          <ButtonLink href="/tools/document-review">Review my document</ButtonLink>
        </div>
      </aside>
    </div>
  )
}
