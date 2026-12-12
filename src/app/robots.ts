import type { MetadataRoute } from 'next'

import { serverURL } from '@/seo/serverURL'

const disallow = ['/admin', '/api/', '/next/']

const aiCrawlers = [
  'GPTBot',
  'ChatGPT-User',
  'OAI-SearchBot',
  'ClaudeBot',
  'Claude-User',
  'Claude-SearchBot',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'Meta-ExternalAgent',
  'CCBot',
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: ['/', '/api/media/file/'], disallow },
      { userAgent: aiCrawlers, allow: ['/', '/api/media/file/'], disallow },
    ],
    sitemap: `${serverURL}/sitemap.xml`,
  }
}
