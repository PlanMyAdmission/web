import { Mail, MapPin, Phone } from 'lucide-react'
import type { Metadata } from 'next'

import { CallbackForm } from '@/components/forms/CallbackForm'
import { SocialLinks } from '@/components/layout/SocialLinks'
import { ButtonLink } from '@/components/ui/Button'
import { FaqSection } from '@/components/ui/FaqSection'
import { addressLine, phoneUrl, whatsappUrl } from '@/utilities/contact'
import { getSiteGlobals } from '@/utilities/getGlobals'
import styles from './styles.module.css'

export const metadata: Metadata = {
  title: 'Talk to a study abroad counsellor',
  description:
    'Ask a Plan My Admission counsellor about universities, applications, costs and visas. Request a callback, message us on WhatsApp or visit our Mumbai office.',
  alternates: { canonical: '/contact' },
}

const helpTopics = [
  'University shortlisting',
  'Application support',
  '1-on-1 counselling',
  'Visa and SOP help',
]

const questions = [
  {
    question: 'What happens after I request a callback?',
    answer:
      'A counsellor calls or messages you on WhatsApp to ask about your marks, budget and target countries, then suggests your next steps. The first session is free.',
  },
  {
    question: 'What should I keep ready for the first call?',
    answer:
      'Your latest marks with the scale, any English or entrance test scores, a rough yearly budget, and the countries or courses you are thinking about. It is fine if some of these are not decided yet.',
  },
  {
    question: 'Can my parents join the conversation?',
    answer:
      'Yes, and many do. Tell the counsellor when they call, or come to the Mumbai office together.',
  },
]

export default async function ContactPage() {
  const { settings } = await getSiteGlobals()
  const { contact } = settings
  const whatsapp = contact?.phone ? whatsappUrl(contact.phone) : undefined

  return (
    <>
      <section className={styles.top}>
        <div>
          <h1>Plan your admission with a real counsellor</h1>
          <p className={styles.lead}>
            Whether you are shortlisting universities, planning your tests or preparing
            applications, our team can turn the next step into a clear plan.
          </p>
          <ul className={styles.topics}>
            {helpTopics.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>
        </div>
        <div className={styles.panel}>
          <h2>Request a callback</h2>
          <p>A counsellor will call or WhatsApp you. The first session is free.</p>
          <CallbackForm whatsapp={whatsapp} />
        </div>
      </section>

      <section className={styles.details}>
        <div className={styles.card}>
          <h2>Contact details</h2>
          <address>
            {contact?.phone && (
              <a href={phoneUrl(contact.phone)}>
                <Phone size={18} aria-hidden="true" />
                {contact.phone}
              </a>
            )}
            {contact?.email && (
              <a href={`mailto:${contact.email}`}>
                <Mail size={18} aria-hidden="true" />
                <span>
                  {contact.email.split('@')[0]}@<wbr />
                  {contact.email.split('@')[1]}
                </span>
              </a>
            )}
          </address>
          <SocialLinks settings={settings} />
        </div>
        {contact?.streetAddress && (
          <div className={styles.office}>
            <h2>Visit our {contact.city} office</h2>
            <p>
              <MapPin size={18} aria-hidden="true" />
              {addressLine(contact)}
            </p>
            <div className={styles.actions}>
              {contact.mapUrl && (
                <ButtonLink href={contact.mapUrl} variant="secondary">
                  Open in Google Maps
                </ButtonLink>
              )}
              {whatsapp && (
                <ButtonLink href={whatsapp} variant="ghost">
                  WhatsApp us first
                </ButtonLink>
              )}
            </div>
          </div>
        )}
      </section>
      <FaqSection heading="Before you call" questions={questions} />
    </>
  )
}
