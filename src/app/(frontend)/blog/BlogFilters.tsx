import { Search } from 'lucide-react'
import Link from 'next/link'

import { Button } from '@/components/ui/Button'
import type { Category } from '@/payload-types'
import styles from './styles.module.css'

const topicUrl = (q: string, topic?: string) => {
  const query = new URLSearchParams({ ...(q && { q }), ...(topic && { topic }) }).toString()
  return query ? `/blog?${query}` : '/blog'
}

export function BlogFilters({
  q,
  topic,
  categories,
}: {
  q: string
  topic: string
  categories: Category[]
}) {
  return (
    <div className={styles.filters}>
      <form className={styles.search} action="/blog" role="search">
        <Search size={18} aria-hidden="true" />
        <input
          type="search"
          name="q"
          defaultValue={q}
          placeholder="Search guides"
          aria-label="Search guides"
        />
        {topic && <input type="hidden" name="topic" value={topic} />}
        <Button type="submit" size="small">
          Search
        </Button>
      </form>
      {categories.length > 0 && (
        <nav className={styles.topics} aria-label="Topics">
          <Link href={topicUrl(q)} aria-current={topic ? undefined : 'true'}>
            All
          </Link>
          {categories.map(({ id, title, slug }) => (
            <Link
              key={id}
              href={topicUrl(q, slug ?? '')}
              aria-current={topic === slug ? 'true' : undefined}
            >
              {title}
            </Link>
          ))}
        </nav>
      )}
    </div>
  )
}
