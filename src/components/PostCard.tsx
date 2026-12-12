import Link from 'next/link'

import { PayloadImage } from '@/components/PayloadImage'
import type { Post } from '@/payload-types'
import { longDate } from '@/utilities/formatters'
import { estimateReadingTime } from '@/utilities/readingTime'
import styles from './PostCard.module.css'

export function PostCard({ post, wide }: { post: Post; wide?: boolean }) {
  const category = post.categories?.find((item) => typeof item === 'object')

  return (
    <article className={wide ? `${styles.card} ${styles.wide}` : styles.card}>
      <div className={styles.photo}>
        <PayloadImage
          media={post.heroImage}
          sizes={wide ? '(max-width: 760px) 100vw, 560px' : '(max-width: 760px) 100vw, 400px'}
        />
      </div>
      <div className={styles.body}>
        {category && <span className={styles.category}>{category.title}</span>}
        <h3>
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </h3>
        {post.excerpt && <p>{post.excerpt}</p>}
        <p className={styles.meta}>
          {post.publishedAt && (
            <time dateTime={post.publishedAt}>{longDate(post.publishedAt)}</time>
          )}
          <span>{estimateReadingTime(post.content)} min read</span>
        </p>
      </div>
    </article>
  )
}
