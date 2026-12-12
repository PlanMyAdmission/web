import type { Where } from 'payload'
import { unstable_cache } from 'next/cache'

import { getPayload } from './getPayload'

const PER_PAGE = 13

export async function searchPosts({ q, topic, page }: { q: string; topic: string; page: number }) {
  const payload = await getPayload()
  const matches: Where = { or: [{ title: { like: q } }, { excerpt: { like: q } }] }
  const result = await payload.find({
    collection: 'posts',
    where: {
      and: [
        { _status: { equals: 'published' } },
        ...(q ? [matches] : []),
        ...(topic ? [{ 'categories.slug': { equals: topic } }] : []),
      ],
    },
    sort: '-publishedAt',
    limit: PER_PAGE,
    page,
    depth: 1,
  })
  return { docs: result.docs, page: result.page ?? page, totalPages: result.totalPages }
}

export const getCategories = unstable_cache(
  async () => {
    const payload = await getPayload()
    const posts = await payload.find({
      collection: 'posts',
      where: { _status: { equals: 'published' } },
      pagination: false,
      depth: 1,
      select: { categories: true },
    })
    const used = posts.docs
      .flatMap((post) => post.categories ?? [])
      .filter((category) => typeof category === 'object')
    return [...new Map(used.map((category) => [category.id, category])).values()].sort((a, b) =>
      a.title.localeCompare(b.title),
    )
  },
  ['posts', 'categories'],
  { tags: ['posts'] },
)
