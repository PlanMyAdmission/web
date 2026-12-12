import { convertLexicalToMarkdown, editorConfigFactory } from '@payloadcms/richtext-lexical'

import { absoluteURL } from '@/seo/serverURL'
import { getPayload } from '@/utilities/getPayload'

export const dynamic = 'force-dynamic'

export async function GET() {
  const payload = await getPayload()
  const editorConfig = await editorConfigFactory.default({ config: payload.config })
  const { docs } = await payload.find({
    collection: 'posts',
    where: { _status: { equals: 'published' } },
    limit: 500,
    depth: 0,
    sort: '-publishedAt',
  })

  const guides = docs.map(({ title, slug, excerpt, content, faqs, sources }) =>
    [
      `# ${title}`,
      absoluteURL(`/blog/${slug}`),
      excerpt,
      content && convertLexicalToMarkdown({ data: content, editorConfig }),
      ...(faqs ?? []).map(({ question, answer }) => `### ${question}\n${answer}`),
      sources?.length &&
        `Sources:\n${sources.map((source) => `- ${source.title}: ${source.url}`).join('\n')}`,
    ]
      .filter(Boolean)
      .join('\n\n'),
  )

  return new Response(guides.join('\n\n---\n\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
    },
  })
}
