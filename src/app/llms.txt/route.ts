import type { CollectionSlug } from 'payload'

import { absoluteURL } from '@/seo/serverURL'
import { getPayload } from '@/utilities/getPayload'
import { getSiteGlobals } from '@/utilities/getGlobals'

type Doc = { slug?: string | null; title?: string | null; excerpt?: string | null }

async function published(collection: CollectionSlug): Promise<Doc[]> {
  const payload = await getPayload()
  const res = await payload.find({
    collection,
    where: { _status: { equals: 'published' } },
    limit: 500,
    depth: 0,
    sort: '-publishedAt',
    select: { slug: true, title: true, excerpt: true },
  })
  return res.docs as Doc[]
}

export const dynamic = 'force-dynamic'

export async function GET() {
  const [{ settings }, posts] = await Promise.all([getSiteGlobals(), published('posts')])
  const { siteName, defaultMeta, contact } = settings

  const guides = posts
    .map(({ slug, title, excerpt }) => `- [${title}](${absoluteURL(`/blog/${slug}`)}): ${excerpt}`)
    .join('\n')

  const out = `# ${siteName}

> ${defaultMeta?.description}

${siteName} is a study abroad counselling company in ${contact?.city}, India, for students in India and their parents. Contact: ${contact?.email}, ${contact?.phone}.

## Free tools
- [AI university matchmaker](${absoluteURL('/tools/university-match')}): a reach, target and safe shortlist from a student's marks, budget, country and intake.
- [AI document reviewer](${absoluteURL('/tools/document-review')}): a score on ten criteria and specific fixes for an SOP, personal statement, supplemental essay or personal history statement. It never rewrites the document.
- [AI resume and LOR reviewer](${absoluteURL('/tools/resume-review')}): a score on ten criteria and specific fixes for a resume or CV, or a letter of recommendation, for university applications. It never rewrites the document.
- [AI interview reviewer](${absoluteURL('/tools/interview-review')}): a score on ten criteria and specific fixes for a practice visa or admission interview, from a pasted transcript or an uploaded recording. It never writes answers for the student.
- [University explorer](${absoluteURL('/universities')}): over 1,200 universities in 11 countries, with admission rates and tuition for US universities from the US College Scorecard.

## Company
- [Pricing](${absoluteURL('/pricing')}): the free plan and the paid Advantage plan, with what each includes.
- [About us](${absoluteURL('/about')})
- [Contact](${absoluteURL('/contact')}): request a free first session with a counsellor.
${guides ? `\n## Guides\n${guides}\n` : ''}
Full text of every guide: ${absoluteURL('/llms-full.txt')}
`

  return new Response(out, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
    },
  })
}
