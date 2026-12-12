import type { Metadata } from 'next'

import { PayloadPage } from '@/components/PayloadPage'
import { getPageMetadata } from '@/utilities/getPage'

export async function generateMetadata(): Promise<Metadata> {
  const { title, ...metadata } = await getPageMetadata('home', '/')
  return { ...metadata, title: title ? { absolute: String(title) } : undefined }
}

export default function HomePage() {
  return <PayloadPage slug="home" />
}
