import type { LegalSection } from '@/components/legal/LegalPage'

export const intro = [
  'PlanMyAdmission.com ("Site") is operated by PMA Study Abroad LLP ("we," "our," or "us"), a limited liability partnership registered in India. These Terms and Conditions ("Terms") govern your use of our website and related services ("Services"). By accessing or using the Site and Services, you agree to comply with and be bound by these Terms.',
  'Planmyadmission operates under PMA Study Abroad LLP (LLPIN: ACP-2639), a limited liability partnership incorporated and registered in Mumbai, Maharashtra, India. By using our services, you acknowledge that you have read, understood, and agreed to our terms and conditions and privacy policies. We strongly encourage all users to carefully review these policies to fully understand their rights and obligations before engaging with our platform or services.',
]

export const sections: LegalSection[] = [
  {
    heading: 'Use of the Website and Services',
    blocks: [
      {
        text: 'You agree to use the Site and Services only for lawful purposes and in compliance with applicable laws.',
      },
      {
        text: 'You certify that all information you provide is truthful, accurate, and complete. False or misleading information may result in denial or termination of services.',
      },
      { text: 'We reserve the right to refuse service or terminate accounts at our discretion.' },
    ],
  },
  {
    heading: 'AI Chatbot and Session Storage',
    blocks: [
      {
        text: 'If you continue using our AI chatbot, you acknowledge and accept that your chatbot messages may be stored locally in your browser and in our backend systems under a session identifier. This is done to maintain conversation continuity, support service operations, and allow internal review by authorized team members. Your chatbot use is also subject to our Privacy Policy.',
      },
    ],
  },
  {
    heading: 'Intellectual Property Rights',
    blocks: [
      {
        text: 'All content, trademarks, and materials on the Site are owned or licensed by PMA Study Abroad LLP and are protected by law.',
      },
      { text: 'You may not reproduce or use any content without our prior written consent.' },
    ],
  },
  {
    heading: 'Payment Terms',
    blocks: [
      {
        text: 'Payments must be made by QR scan only. You must share the payment confirmation screenshot via WhatsApp at +91 88280 99194 or email support@planmyadmission.com.',
      },
      {
        text: 'University application fees are paid directly by you and are separate from our fees.',
      },
      { text: 'Fees paid to us are non-refundable except as per our refund policy.' },
    ],
  },
  {
    heading: 'No Guarantee of Outcomes',
    blocks: [
      {
        text: 'We provide advice and support, but admission, visa approval, and scholarships depend on external factors beyond our control. No guarantees are made.',
      },
    ],
  },
  {
    heading: 'Limitation of Liability',
    blocks: [
      {
        text: 'PMA Study Abroad LLP and its affiliates shall not be liable for indirect, incidental, or consequential damages arising from your use of our Site or Services.',
      },
      { text: 'Our total liability is limited to the fees you paid for the Services.' },
    ],
  },
  {
    heading: 'User Content',
    blocks: [
      {
        text: 'By submitting content to our Site, you grant us a license to use it for providing our Services.',
      },
      { text: 'You are responsible for the legality and appropriateness of your submissions.' },
    ],
  },
  {
    heading: 'Privacy',
    blocks: [
      {
        text: 'Your use of the Site is subject to our Privacy Policy, detailing how we handle your personal data.',
      },
    ],
  },
  {
    heading: 'Third-Party Links',
    blocks: [{ text: 'We are not responsible for third-party websites linked on our Site.' }],
  },
  {
    heading: 'Changes to Terms',
    blocks: [
      {
        text: 'We may update these Terms at any time. Continued use signifies acceptance of changes.',
      },
    ],
  },
  {
    heading: 'Termination',
    blocks: [{ text: 'We may suspend or terminate your access for violations of these Terms.' }],
  },
  {
    heading: 'Governing Law',
    blocks: [
      {
        text: 'These Terms are governed by Indian law, with disputes resolved exclusively in Mumbai courts.',
      },
    ],
  },
  {
    heading: 'Severability',
    blocks: [{ text: 'Invalid provisions do not affect the rest of the Terms.' }],
  },
  {
    heading: 'Contact Us',
    blocks: [{ text: 'Email: support@planmyadmission.com' }, { text: 'Phone: +91 88280 99194' }],
  },
]
