import type { Metadata } from 'next'

import { PostCard } from '@/components/PostCard'
import { ButtonLink } from '@/components/ui/Button'
import { PageHead } from '@/components/ui/PageHead'
import { Pagination } from '@/components/Pagination'
import type { Category, Post } from '@/payload-types'
import { getCategories, searchPosts } from '@/utilities/searchPosts'
import { BlogFilters } from './BlogFilters'
import styles from './styles.module.css'

type SearchParams = Promise<{ q?: string; topic?: string; page?: string }>

export async function generateMetadata({
  searchParams,
}: {
  searchParams: SearchParams
}): Promise<Metadata> {
  const { q, topic, page } = await searchParams
  return {
    title: 'Study abroad guides for Indian students',
    description:
      'Practical guides on SOPs, recommendation letters, shortlisting, costs, loans and visas for students in India planning to study abroad.',
    alternates: { canonical: '/blog' },
    ...((q || topic || page) && { robots: { index: false, follow: true } }),
  }
}

export default async function BlogPage({ searchParams }: { searchParams: SearchParams }) {
  const { q = '', topic = '', page = '1' } = await searchParams
  const [{ docs, page: current, totalPages }, categories] = await Promise.all([
    searchPosts({ q, topic, page: Math.max(1, Number(page) || 1) }),
    getCategories(),
  ])
  const filtered = Boolean(q || topic)
  const isLead = (index: number) => index === 0 && current === 1 && !filtered

  return (
    <section className={styles.page}>
      <PageHead heading="Guides for your study abroad plans">
        Practical guides on universities, applications, costs and scholarships, with the sources
        listed under each one.
      </PageHead>
      <BlogFilters q={q} topic={topic} categories={categories as Category[]} />
      {docs.length > 0 ? (
        <div className={styles.grid}>
          {(docs as Post[]).map((post, index) => (
            <PostCard key={post.id} post={post} wide={isLead(index)} />
          ))}
        </div>
      ) : (
        <div className={styles.empty}>
          <h2>{filtered ? 'Nothing matches that' : 'No guides yet'}</h2>
          <p>
            {filtered
              ? 'Try a different word, or remove the topic.'
              : 'The first ones are on their way. Meanwhile, get free feedback on your SOP or CV.'}
          </p>
          <ButtonLink href={filtered ? '/blog' : '/tools/document-review'} variant="outline">
            {filtered ? 'See all guides' : 'Try the document reviewer'}
          </ButtonLink>
        </div>
      )}
      <Pagination
        path="/blog"
        query={{ ...(q && { q }), ...(topic && { topic }) }}
        page={current}
        totalPages={totalPages}
      />
    </section>
  )
}
