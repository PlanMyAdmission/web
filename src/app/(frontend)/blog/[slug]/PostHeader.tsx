import Link from 'next/link'

import type { Post } from '@/payload-types'
import { longDate } from '@/utilities/formatters'
import { estimateReadingTime } from '@/utilities/readingTime'
import styles from './styles.module.css'

export function PostHeader({ post }: { post: Post }) {
  const category = post.categories?.find((item) => typeof item === 'object')
  const author = typeof post.author === 'object' ? post.author?.name : null

  return (
    <header className={styles.header}>
      <nav className={styles.crumbs} aria-label="Breadcrumb">
        <Link href="/blog">Guides</Link>
        {category && (
          <>
            <span aria-hidden="true">/</span>
            <Link href={`/blog?topic=${category.slug}`}>{category.title}</Link>
          </>
        )}
      </nav>
      <h1>{post.title}</h1>
      {post.excerpt && <p className={styles.excerpt}>{post.excerpt}</p>}
      <p className={styles.meta}>
        {author && <strong>{author}</strong>}
        {post.publishedAt && <time dateTime={post.publishedAt}>{longDate(post.publishedAt)}</time>}
        <span>{estimateReadingTime(post.content)} min read</span>
      </p>
    </header>
  )
}
