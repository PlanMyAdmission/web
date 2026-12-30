import type { MetadataRoute } from 'next'
import type { CollectionSlug } from 'payload'

import { absoluteURL } from '@/seo/serverURL'
import { getIndexedUniversities } from '@/utilities/getUniversities'
import { getPayload } from '@/utilities/getPayload'

const codePages = [
  '/tools/university-match',
  '/tools/document-review',
  '/tools/resume-review',
  '/tools/interview-review',
  '/universities',
  '/blog',
  '/contact',
  '/privacy',
  '/terms',
]

type SitemapDoc = { slug?: string | null; updatedAt?: string | null }

async function publishedDocs(collection: CollectionSlug): Promise<SitemapDoc[]> {
  const payload = await getPayload()
  const res = await payload.find({
    collection,
    where: { _status: { equals: 'published' } },
    limit: 1000,
    depth: 0,
    select: { slug: true, updatedAt: true },
  })
  return res.docs as SitemapDoc[]
}

const entries = (docs: SitemapDoc[], base: string): MetadataRoute.Sitemap =>
  docs.map(({ slug, updatedAt }) => ({
    url: absoluteURL(slug === 'home' ? '/' : `${base}/${slug}`),
    lastModified: updatedAt ?? undefined,
  }))

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [pages, posts, universities] = await Promise.all([
    publishedDocs('pages'),
    publishedDocs('posts'),
    getIndexedUniversities(),
  ])

  return [
    ...entries(pages, ''),
    ...codePages.map((path) => ({ url: absoluteURL(path) })),
    ...entries(posts, '/blog'),
    ...universities.map(({ slug }) => ({ url: absoluteURL(`/universities/${slug}`) })),
  ]
}
