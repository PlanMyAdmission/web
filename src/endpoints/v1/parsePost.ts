const text = (value: unknown) => (typeof value === 'string' ? value.trim() : '')

const rows = (value: unknown) =>
  (Array.isArray(value) ? value : []).filter(
    (row): row is Record<string, unknown> => typeof row === 'object' && row !== null,
  )

const isWebAddress = (value: string) => /^https?:\/\//.test(value)

export function parsePost(data: unknown) {
  const body = (data ?? {}) as Record<string, unknown>

  const post = {
    title: text(body.title),
    slug: text(body.slug),
    excerpt: text(body.excerpt),
    category: text(body.category),
    markdown: text(body.markdown),
    metaTitle: text(body.metaTitle),
    metaDescription: text(body.metaDescription),
    bannerAlt: text(body.bannerAlt),
    faqs: rows(body.faqs)
      .map((row) => ({ question: text(row.question), answer: text(row.answer) }))
      .filter((row) => row.question && row.answer),
    sources: rows(body.sources)
      .map((row) => ({ title: text(row.title), url: text(row.url) }))
      .filter((row) => row.title && isWebAddress(row.url)),
    reviewNotes: (Array.isArray(body.reviewNotes) ? body.reviewNotes : [])
      .map(text)
      .filter(Boolean),
  }

  const complete =
    post.title && post.slug && post.excerpt && post.category && post.markdown && post.bannerAlt
  return complete ? post : null
}
