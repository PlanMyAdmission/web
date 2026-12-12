import type { Metadata } from 'next'

import { LegalPage } from '@/components/legal/LegalPage'
import { intro, sections } from './content'

export const metadata: Metadata = {
  title: 'Terms and conditions',
  description: 'The terms for using the Plan My Admission website and services.',
  alternates: { canonical: '/terms' },
}

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms and conditions"
      updated="September 2025"
      intro={intro}
      sections={sections}
    />
  )
}
