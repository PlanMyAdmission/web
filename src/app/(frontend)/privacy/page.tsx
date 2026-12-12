import type { Metadata } from 'next'

import { LegalPage } from '@/components/legal/LegalPage'
import { intro, sections } from './content'

export const metadata: Metadata = {
  title: 'Privacy policy',
  description: 'How Plan My Admission collects, uses and protects your personal information.',
  alternates: { canonical: '/privacy' },
}

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy" updated="September 2025" intro={intro} sections={sections} />
  )
}
