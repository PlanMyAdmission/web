import { convertMarkdownToLexical, editorConfigFactory } from '@payloadcms/richtext-lexical'
import { readFile } from 'fs/promises'
import path from 'path'
import type { Payload } from 'payload'

import { guidesDir } from './paths'
import { ensureUpload } from './upload'

const guides = [
  {
    slug: 'how-to-write-a-statement-of-purpose',
    title: 'How to write a statement of purpose that admissions committees remember',
    metaTitle: 'How to write an SOP: structure, examples and checklist',
    excerpt:
      'What to open with, how to show evidence, and how to prove you chose the programme on purpose.',
    category: 'Essays',
    image: 'guide-sop.jpg',
    alt: 'A student revising a printed draft with a pencil in a university library',
    sources: [
      {
        title: 'MIT EECS Communication Lab: graduate school statement of purpose',
        url: 'https://mitcommlab.mit.edu/eecs/commkit/graduate-school-statement-of-purpose/',
      },
      {
        title: 'Prospects: personal statements for postgraduate applications',
        url: 'https://www.prospects.ac.uk/postgraduate-study/masters-degrees/personal-statements-for-postgraduate-applications',
      },
    ],
  },
  {
    slug: 'how-to-ask-for-a-letter-of-recommendation',
    title: 'How to ask for a strong letter of recommendation',
    metaTitle: 'How to ask for a letter of recommendation (LOR)',
    excerpt: 'Who to ask, what to send them, and how to spot faint praise before it hurts you.',
    category: 'Applications',
    image: 'guide-lor.jpg',
    alt: 'A student talking with her professor in a university corridor',
    sources: [
      {
        title: 'University of Memphis Graduate School: letters of recommendation',
        url: 'https://www.memphis.edu/graduateschool/news-events/letters_of_recommendation_for_graduate_school.php',
      },
    ],
  },
  {
    slug: 'can-you-use-ai-on-your-sop',
    title: 'Can you use AI on your SOP? What universities actually allow',
    metaTitle: 'Can you use ChatGPT or AI for your SOP?',
    excerpt:
      'Where universities draw the line, and how to use AI as a reader rather than a writer.',
    category: 'Essays',
    image: 'guide-ai.jpg',
    alt: 'A student writing notes by hand beside a closed laptop',
    sources: [
      {
        title: 'Cornell University Graduate School: use of generative AI in applications',
        url: 'https://gradschool.cornell.edu/admissions/application-steps/important-application-policies/use-of-generative-ai-in-graduate-admissions-applications/',
      },
    ],
  },
  {
    slug: 'uk-masters-personal-statement',
    title: "Writing a personal statement for a UK master's: 500 words that count",
    metaTitle: "UK master's personal statement: a 500-word structure",
    excerpt: 'A five-paragraph structure for the one page UK tutors read.',
    category: 'Essays',
    image: 'guide-ps.jpg',
    alt: 'A student walking through a historic British university quad in autumn',
    sources: [
      {
        title: 'Prospects: personal statements for postgraduate applications',
        url: 'https://www.prospects.ac.uk/postgraduate-study/masters-degrees/personal-statements-for-postgraduate-applications',
      },
    ],
  },
]

async function ensureCategory(payload: Payload, title: string) {
  const { docs } = await payload.find({
    collection: 'categories',
    where: { title: { equals: title } },
    limit: 1,
  })
  if (docs[0]) return docs[0].id
  return (await payload.create({ collection: 'categories', data: { title } })).id
}

export async function seedPosts(payload: Payload) {
  const editorConfig = await editorConfigFactory.default({ config: payload.config })

  for (const guide of guides) {
    const { totalDocs } = await payload.count({
      collection: 'posts',
      where: { slug: { equals: guide.slug } },
    })
    if (totalDocs > 0) continue

    const markdown = await readFile(path.join(guidesDir, `${guide.slug}.md`), 'utf8')
    const image = await ensureUpload(payload, guide.image, guide.alt)
    await payload.create({
      collection: 'posts',
      data: {
        title: guide.title,
        slug: guide.slug,
        excerpt: guide.excerpt,
        content: convertMarkdownToLexical({ editorConfig, markdown }),
        heroImage: image,
        categories: [await ensureCategory(payload, guide.category)],
        sources: guide.sources,
        meta: { title: guide.metaTitle, description: guide.excerpt, image },
        publishedAt: new Date().toISOString(),
        _status: 'published',
      },
    })
    payload.logger.info(`Created post: ${guide.slug}`)
  }
}
