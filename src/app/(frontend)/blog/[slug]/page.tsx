import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'

import { JsonLd } from '@/components/JsonLd'
import { PayloadImage } from '@/components/PayloadImage'
import { RefreshOnSave } from '@/components/RefreshOnSave'
import type { Post } from '@/payload-types'
import { articleSchema } from '@/seo/schema/article'
import { breadcrumbSchema } from '@/seo/schema/breadcrumbs'
import { getDocBySlug, getDraftDocBySlug, getPublishedSlugs } from '@/utilities/getContent'
import { getSiteGlobals } from '@/utilities/getGlobals'
import { ogImages } from '@/utilities/ogImage'
import { PostBody } from './PostBody'
import { PostHeader } from './PostHeader'
import { RelatedPosts } from './RelatedPosts'
import styles from './styles.module.css'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const slugs = await getPublishedSlugs('posts')
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = (await getDocBySlug({ collection: 'posts', slug })) as Post | null
  if (!post) return {}
  const images = ogImages(post.heroImage)
  return {
    title: post.meta?.title || post.title,
    description: post.meta?.description || post.excerpt || undefined,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      type: 'article',
      url: `/blog/${slug}`,
      ...(post.publishedAt && { publishedTime: post.publishedAt }),
      modifiedTime: post.updatedAt,
      ...(images.length > 0 && { images }),
    },
  }
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params
  const { isEnabled: isDraft } = await draftMode()
  const post = (
    isDraft
      ? await getDraftDocBySlug({ collection: 'posts', slug })
      : await getDocBySlug({ collection: 'posts', slug })
  ) as Post | null

  if (!post) notFound()

  const { settings } = await getSiteGlobals()

  return (
    <>
      <JsonLd data={articleSchema(post, settings.siteName)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Guides', path: '/blog' },
          { name: post.title, path: `/blog/${slug}` },
        ])}
      />
      {isDraft && <RefreshOnSave />}
      <article>
        <PostHeader post={post} />
        <div className={styles.hero}>
          <PayloadImage media={post.heroImage} sizes="(max-width: 1180px) 100vw, 1180px" priority />
        </div>
        <PostBody post={post} />
      </article>
      <RelatedPosts slug={slug} />
    </>
  )
}
