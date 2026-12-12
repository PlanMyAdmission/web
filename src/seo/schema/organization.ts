import type { SiteSetting } from '@/payload-types'
import { absoluteURL, serverURL } from '../serverURL'

export function organizationSchema({ siteName, contact, socialLinks, defaultMeta }: SiteSetting) {
  const sameAs = (socialLinks ?? []).map(({ url }) => url)

  return {
    '@context': 'https://schema.org',
    '@type': ['EducationalOrganization', 'LocalBusiness'],
    '@id': `${serverURL}/#organization`,
    name: siteName,
    url: serverURL,
    logo: absoluteURL('/android-chrome-512x512.png'),
    image: absoluteURL('/og-image.png'),
    ...(defaultMeta?.description && { description: defaultMeta.description }),
    ...(contact?.legalName && { legalName: contact.legalName }),
    ...(contact?.email && { email: contact.email }),
    ...(contact?.phone && { telephone: contact.phone }),
    ...(contact?.streetAddress && {
      address: {
        '@type': 'PostalAddress',
        streetAddress: contact.streetAddress,
        addressLocality: contact.city,
        addressRegion: contact.region,
        postalCode: contact.postalCode,
        addressCountry: 'IN',
      },
    }),
    ...(sameAs.length > 0 && { sameAs }),
  }
}
