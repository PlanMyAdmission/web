import Link from 'next/link'

import { PostCard } from '@/components/PostCard'
import { SectionHeading } from '@/components/ui/SectionHeading'
import type { LatestGuidesBlock, Post } from '@/payload-types'
import { getPublishedPage } from '@/utilities/getContent'
import styles from './styles.module.css'

const SHOWN = 3

export async function LatestGuidesComponent({ heading }: LatestGuidesBlock) {
  const { docs } = await getPublishedPage({
    collection: 'posts',
    limit: SHOWN,
    sort: '-publishedAt',
  })
  if (docs.length === 0) return null

  return (
    <section className={styles.section}>
      <div className={styles.wrap}>
        <div className={styles.top}>
          <SectionHeading heading={heading} />
          <Link href="/blog">See all guides</Link>
        </div>
        <div className={styles.grid}>
          {(docs as Post[]).map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  )
}
