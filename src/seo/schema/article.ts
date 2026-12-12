import type { Post } from '@/payload-types'
import { absoluteURL, serverURL } from '../serverURL'

export function articleSchema(post: Post, publisher: string) {
  const image = typeof post.heroImage === 'object' ? post.heroImage?.url : null
  const author = typeof post.author === 'object' ? post.author?.name : null

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    inLanguage: 'en-IN',
    mainEntityOfPage: absoluteURL(`/blog/${post.slug}`),
    ...(post.excerpt && { description: post.excerpt }),
    ...(image && { image: new URL(image, serverURL).toString() }),
    ...(post.publishedAt && { datePublished: post.publishedAt }),
    dateModified: post.updatedAt,
    author: author
      ? { '@type': 'Person', name: author }
      : { '@type': 'Organization', '@id': `${serverURL}/#organization`, name: publisher },
    publisher: { '@type': 'Organization', '@id': `${serverURL}/#organization`, name: publisher },
    ...(post.sources &&
      post.sources.length > 0 && {
        citation: post.sources.map(({ title, url }) => ({ '@type': 'WebPage', name: title, url })),
      }),
  }
}
