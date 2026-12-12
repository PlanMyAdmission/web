import type { Metadata } from 'next'

import { PayloadPage } from '@/components/PayloadPage'
import { getPageMetadata } from '@/utilities/getPage'

export async function generateMetadata(): Promise<Metadata> {
  return getPageMetadata('pricing')
}

export default function PricingPage() {
  return <PayloadPage slug="pricing" />
}
