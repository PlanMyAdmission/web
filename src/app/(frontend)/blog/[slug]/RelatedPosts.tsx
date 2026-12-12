import { PostCard } from '@/components/PostCard'
import type { Post } from '@/payload-types'
import { getPublishedPage } from '@/utilities/getContent'
import styles from './styles.module.css'

const SHOWN = 3

export async function RelatedPosts({ slug }: { slug: string }) {
  const { docs } = await getPublishedPage({
    collection: 'posts',
    limit: SHOWN + 1,
    sort: '-publishedAt',
  })
  const posts = (docs as Post[]).filter((post) => post.slug !== slug).slice(0, SHOWN)
  if (posts.length === 0) return null

  return (
    <section className={styles.related}>
      <h2>Read next</h2>
      <div className={styles.grid}>
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  )
}
