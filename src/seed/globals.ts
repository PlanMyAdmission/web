import type { Payload } from 'payload'

export async function seedGlobals(payload: Payload) {
  await payload.updateGlobal({
    slug: 'site-settings',
    data: {
      siteName: 'Plan My Admission',
      defaultMeta: {
        title: 'Plan My Admission: study abroad counselling for Indian students',
        description:
          'Study abroad counselling for students in India, from university shortlist to visa. Free AI tools to find universities and review your SOP.',
      },
      contact: {
        legalName: 'PMA Study Abroad LLP',
        email: 'support@planmyadmission.com',
        phone: '+91 88280 99194',
        streetAddress: 'PlanMyAdmission, Horizon, Datta Mandir Road, Bhandup West',
        city: 'Mumbai',
        region: 'Maharashtra',
        postalCode: '400078',
        mapUrl:
          'https://www.google.com/maps/search/?api=1&query=Atul+Projects+Horizon+Bhandup+West+Mumbai',
      },
      socialLinks: [
        { platform: 'Instagram', url: 'https://instagram.com/planmyadmission' },
        {
          platform: 'Facebook',
          url: 'https://www.facebook.com/profile.php?id=61552697291311',
        },
        {
          platform: 'YouTube',
          url: 'https://www.youtube.com/channel/UCU5motLLs6TlH79FbnLBANg',
        },
        { platform: 'X', url: 'https://twitter.com/planmyadmission' },
      ],
    },
  })
  payload.logger.info('Updated site-settings global')

  await payload.updateGlobal({
    slug: 'header',
    data: {
      navItems: [
        {
          label: 'Tools',
          links: [
            {
              label: 'University Matchmaker',
              url: '/tools/university-match',
              description: 'Get a shortlist for your profile',
            },
            {
              label: 'Document Reviewer',
              url: '/tools/document-review',
              description: 'Get feedback on your SOP or essay',
            },
            {
              label: 'Resume and LOR Reviewer',
              url: '/tools/resume-review',
              description: 'Get feedback on your resume or recommendation letter',
            },
            {
              label: 'Interview Reviewer',
              url: '/tools/interview-review',
              description: 'Get feedback on a practice visa or admission interview',
            },
          ],
        },
        { label: 'Universities', url: '/universities' },
        { label: 'Guides', url: '/blog' },
        { label: 'Pricing', url: '/pricing' },
        { label: 'About us', url: '/about' },
      ],
      cta: { label: 'Talk to an expert', url: '/contact' },
    },
  })
  payload.logger.info('Updated header global')

  await payload.updateGlobal({
    slug: 'footer',
    data: {
      tagline:
        'Study abroad counselling for students in India, from your first shortlist to your visa.',
      columns: [
        {
          label: 'Free tools',
          links: [
            { label: 'University matchmaker', url: '/tools/university-match' },
            { label: 'SOP and essay reviewer', url: '/tools/document-review' },
            { label: 'Resume and LOR reviewer', url: '/tools/resume-review' },
            { label: 'Interview reviewer', url: '/tools/interview-review' },
            { label: 'Explore universities', url: '/universities' },
          ],
        },
        {
          label: 'Learn',
          links: [
            { label: 'Guides', url: '/blog' },
            { label: 'How it works', url: '/#how-it-works' },
            { label: 'Pricing', url: '/pricing' },
          ],
        },
        {
          label: 'Company',
          links: [
            { label: 'About us', url: '/about' },
            { label: 'Contact', url: '/contact' },
            { label: 'Privacy policy', url: '/privacy' },
            { label: 'Terms and conditions', url: '/terms' },
          ],
        },
      ],
    },
  })
  payload.logger.info('Updated footer global')
}
