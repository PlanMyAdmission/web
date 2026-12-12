import type { Media } from '@/payload-types'

export const defaultOgImage = {
  url: '/og-image.png',
  width: 1200,
  height: 630,
  alt: 'Plan My Admission: study abroad counselling',
}

const isMedia = (m: unknown): m is Media => typeof m === 'object' && m !== null && 'url' in m

export function ogImages(media: unknown) {
  const image = isMedia(media) ? media.sizes?.og : null
  return image?.url ? [{ url: image.url, width: 1200, height: 630 }] : [defaultOgImage]
}
