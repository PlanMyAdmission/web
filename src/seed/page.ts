import type { Payload } from 'payload'

import type { Page } from '@/payload-types'

type SeedPage = Pick<Page, 'layout' | 'slug' | 'title'> & { meta?: Page['meta'] }

export async function upsertPage(payload: Payload, data: SeedPage) {
  const existing = await payload.find({
    collection: 'pages',
    where: { slug: { equals: data.slug } },
    limit: 1,
    depth: 0,
  })

  if (existing.docs.length === 0) {
    await payload.create({
      collection: 'pages',
      data: { ...data, _status: 'published' },
    })
    payload.logger.info(`Created ${data.slug} page`)
    return
  }

  await payload.update({
    collection: 'pages',
    id: existing.docs[0].id,
    data: { ...data, _status: 'published' },
  })
  payload.logger.info(`Updated ${data.slug} page`)
}
