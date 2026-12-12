import { convertMarkdownToLexical, editorConfigFactory } from '@payloadcms/richtext-lexical'
import { addDataAndFileToRequest, type Endpoint, type PayloadRequest } from 'payload'

import { isContentWriter } from './isContentWriter'
import { parsePost } from './parsePost'

async function findOrCreateCategory(title: string, req: PayloadRequest) {
  const { docs } = await req.payload.find({
    collection: 'categories',
    where: { title: { equals: title } },
    limit: 1,
    depth: 0,
    req,
  })
  if (docs[0]) return docs[0].id

  const category = await req.payload.create({ collection: 'categories', data: { title }, req })
  return category.id
}

export const ingestPost: Endpoint = {
  path: '/v1/posts/ingest',
  method: 'post',
  handler: async (req) => {
    if (!isContentWriter(req))
      return Response.json({ ok: false, error: 'Unauthorized.' }, { status: 401 })

    await addDataAndFileToRequest(req)

    const post = parsePost(req.data)
    const file = req.file
    if (!post || !file?.mimetype.startsWith('image/'))
      return Response.json({ ok: false, error: 'Invalid post.' }, { status: 400 })

    const { totalDocs } = await req.payload.count({
      collection: 'posts',
      where: { slug: { equals: post.slug } },
      req,
    })
    if (totalDocs > 0)
      return Response.json({ ok: false, error: 'Post already exists.' }, { status: 409 })

    const content = convertMarkdownToLexical({
      editorConfig: await editorConfigFactory.default({ config: req.payload.config }),
      markdown: post.markdown,
    })

    const category = await findOrCreateCategory(post.category, req)
    const banner = await req.payload.create({
      collection: 'media',
      data: { alt: post.bannerAlt },
      file,
      req,
    })

    const { id } = await req.payload.create({
      collection: 'posts',
      draft: true,
      data: {
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt,
        content,
        heroImage: banner.id,
        categories: [category],
        faqs: post.faqs,
        sources: post.sources,
        origin: 'writer',
        reviewNotes: post.reviewNotes.map((note) => ({ note })),
        meta: { title: post.metaTitle, description: post.metaDescription, image: banner.id },
        _status: 'draft',
      },
      req,
    })

    return Response.json({ ok: true, post: { id, slug: post.slug } }, { status: 201 })
  },
}
