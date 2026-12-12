import type { Metadata } from 'next'

import { PayloadPage } from '@/components/PayloadPage'
import { getPageMetadata } from '@/utilities/getPage'

export async function generateMetadata(): Promise<Metadata> {
  return getPageMetadata('about')
}

export default function AboutPage() {
  return <PayloadPage slug="about" />
}
