import type { Endpoint } from 'payload'

import { isContentWriter } from './isContentWriter'

export const listPosts: Endpoint = {
  path: '/v1/posts',
  method: 'get',
  handler: async (req) => {
    if (!isContentWriter(req))
      return Response.json({ ok: false, error: 'Unauthorized.' }, { status: 401 })

    const { docs } = await req.payload.find({
      collection: 'posts',
      draft: true,
      sort: '-createdAt',
      pagination: false,
      depth: 0,
      select: { title: true, slug: true, _status: true },
      req,
    })

    return Response.json({
      posts: docs.map(({ id, title, slug, _status }) => ({ id, title, slug, status: _status })),
    })
  },
}
