import type { PricingPlansBlock } from '@/payload-types'
import { absoluteURL, serverURL } from '../serverURL'

export function plansSchema(plans: PricingPlansBlock['plans']) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Study abroad counselling',
    serviceType: 'Overseas education counselling',
    areaServed: 'IN',
    provider: { '@id': `${serverURL}/#organization` },
    offers: plans.map(({ name, description, price }) => ({
      '@type': 'Offer',
      name,
      description,
      price,
      priceCurrency: 'INR',
      url: absoluteURL('/pricing'),
    })),
  }
}
