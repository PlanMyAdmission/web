import type { LegalSection } from '@/components/legal/LegalPage'

export const intro = [
  'PlanMyAdmission ("we," "our," or "us") is committed to protecting and respecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website [www.planmyadmission.com] and use our services. Please read this policy carefully to understand our views and practices regarding your personal data and how we will treat it.',
  'Planmyadmission operates under PMA Study Abroad LLP (LLPIN: ACP-2639), a limited liability partnership incorporated and registered in Mumbai, Maharashtra, India. By using our services, you acknowledge that you have read, understood, and agreed to our terms and conditions and privacy policies. We strongly encourage all users to carefully review these policies to fully understand their rights and obligations before engaging with our platform or services.',
]

export const sections: LegalSection[] = [
  {
    heading: 'Information We Collect',
    blocks: [
      { text: 'We may collect and process the following data about you:' },
      {
        term: 'Personal Identification Information',
        text: 'Name, email address, phone numbers, postal address, date of birth, and other identifiers.',
      },
      {
        term: 'Application and Academic Details',
        text: 'Education history, documents you provide for university applications, test scores, and counseling sessions details.',
      },
      {
        term: 'Chatbot Session Data',
        text: 'When you use our AI chatbot, we may store your chatbot messages, browser-generated session identifier, timestamps, page context, and basic device or browser metadata to maintain conversation continuity, review service quality, and support your requests.',
      },
      {
        term: 'Payment Information',
        text: 'Payment transaction details, QR scan payment confirmations, and billing information.',
      },
      {
        term: 'Usage Data',
        text: 'Information about how you use our website and services including IP address, browser type, pages visited, access times, and referring URLs.',
      },
      {
        term: 'Cookies and Tracking Technologies',
        text: 'We use cookies and similar technologies to improve your experience and collect usage data (see section 7).',
      },
    ],
  },
  {
    heading: 'How We Use Your Information',
    blocks: [
      { text: 'We use your personal information to:' },
      {
        list: [
          'Provide, operate, and maintain our services',
          'Process your applications and support your study abroad journey',
          'Communicate with you regarding your account or services',
          'Personalize your experience and deliver tailored recommendations (including AI-based tools)',
          'Maintain chatbot session continuity across visits on the same device and review chatbot conversations internally for support, quality control, and product improvement',
          'Manage payments and prevent fraud or unauthorized transactions',
          'Improve our website, service offerings, and customer support',
          'Comply with legal obligations and enforce our policies',
        ],
      },
    ],
  },
  {
    heading: 'Disclosure of Information',
    blocks: [
      { text: 'We do not sell your personal information. We may share your information with:' },
      {
        term: 'Partner Universities and Service Providers',
        text: 'For application processing, scholarship applications, and related educational services.',
      },
      {
        term: 'Payment Processors and Financial Institutions',
        text: 'To facilitate payments and refunds securely.',
      },
      {
        term: 'Legal Authorities',
        text: 'When required to comply with legal obligations, requests, or to protect our legal rights.',
      },
      {
        term: 'Service Providers and Contractors',
        text: 'Who assist in business operations under strict confidentiality agreements.',
      },
    ],
  },
  {
    heading: 'Data Security',
    blocks: [
      {
        text: 'We implement appropriate technical and organizational measures to protect your data against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet or electronic storage is 100% secure, and we cannot guarantee absolute security.',
      },
    ],
  },
  {
    heading: 'Your Rights',
    blocks: [
      { text: 'Depending on your jurisdiction, you may have the right to:' },
      {
        list: [
          'Access, correct, or delete your personal information',
          'Object to or restrict certain data processing',
          'Withdraw consent where processing is based on it',
          'Lodge complaints with relevant data protection authorities',
        ],
      },
      { text: 'To exercise your rights, please contact us at support@planmyadmission.com.' },
    ],
  },
  {
    heading: 'Data Retention',
    blocks: [
      {
        text: 'We retain your personal information only for as long as necessary to provide our services, comply with legal requirements, resolve disputes, and enforce agreements. Chatbot history may also be stored locally on your device through browser storage and on our backend systems under a session identifier to support conversation continuity and internal review.',
      },
    ],
  },
  {
    heading: 'Cookies and Tracking',
    blocks: [
      {
        text: 'Our website uses cookies to enhance your experience. You can control cookie preferences via your browser settings. For more details, refer to our Cookie Policy on the website.',
      },
    ],
  },
  {
    heading: 'International Data Transfers',
    blocks: [
      {
        text: 'If you are located outside India, your data may be transferred to, stored, and processed in India or other countries where our service providers operate. We ensure such transfers comply with applicable data protection laws.',
      },
    ],
  },
  {
    heading: "Children's Privacy",
    blocks: [
      {
        text: 'Our services are not intended for individuals under 18 without parental consent. We do not knowingly collect or solicit personally identifiable information from children under 18.',
      },
    ],
  },
  {
    heading: 'Changes to This Policy',
    blocks: [
      {
        text: 'We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page with an updated effective date. Continued use of our services constitutes your acceptance of the updated policy.',
      },
    ],
  },
  {
    heading: 'Limitation of Liability and Legal Safeguards',
    blocks: [
      {
        text: 'By using PlanMyAdmission services, you agree that PlanMyAdmission shall not be held liable for any indirect, incidental, consequential, or punitive damages arising from data breaches or third-party misuse of your information. We reserve the right to disclose your information to defend or enforce our legal rights and interests.',
      },
    ],
  },
  {
    heading: 'Contact Us',
    blocks: [
      {
        text: 'If you have any questions about this Privacy Policy or your personal data, please contact us at:',
      },
      { term: 'Email', text: 'support@planmyadmission.com' },
      { term: 'Phone', text: '+91 88280 99194' },
      {
        term: 'Address',
        text: 'PMA Study Abroad, Samarth Garden, Datta Mandir Road, Bhandup - 400078',
      },
    ],
  },
]
