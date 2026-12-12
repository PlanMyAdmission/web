import type { University } from '@/types/tools'
import { absoluteURL } from '../serverURL'

export function universitySchema({
  name,
  slug,
  city,
  country,
  website,
  description,
  founded,
  photo_url,
  reference_url,
}: University) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollegeOrUniversity',
    name,
    url: website ?? absoluteURL(`/universities/${slug}`),
    ...(description && { description }),
    ...(founded && { foundingDate: String(founded) }),
    ...(photo_url && { image: photo_url }),
    ...(reference_url && { sameAs: reference_url }),
    address: {
      '@type': 'PostalAddress',
      ...(city && { addressLocality: city }),
      addressCountry: country,
    },
  }
}
