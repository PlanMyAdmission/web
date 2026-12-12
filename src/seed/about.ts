import type { Payload } from 'payload'

import { upsertPage } from './page'
import { ensureUpload } from './upload'

const questions = [
  {
    question: 'How do you help students choose a university?',
    answer:
      'We start from your marks, test scores, budget and goals, shortlist programmes that fit, and then talk the list through with you so every choice has a clear reason: course content, outcomes, cost and your chances of admission.',
  },
  {
    question: 'Do you support applications to more than one country?',
    answer:
      'Yes. Students commonly apply to universities in more than one country, such as the USA, UK, Canada and Australia. Your counsellor plans the different deadlines, documents and tests in one timeline.',
  },
  {
    question: 'Where is Plan My Admission based?',
    answer:
      'Our office is in Bhandup West, Mumbai. We also counsel students across India by phone, WhatsApp and video call.',
  },
]

export async function seedAboutPage(payload: Payload) {
  const campus = await ensureUpload(
    payload,
    'about-hero-campus.jpg',
    'Students on the lawns of a historic university campus',
  )
  const session = await ensureUpload(
    payload,
    'about-story-students.jpg',
    'Two people reviewing options together on a laptop',
  )
  const founder = await ensureUpload(
    payload,
    'founder.jpg',
    'Ram Nivas, founder of Plan My Admission',
  )

  await upsertPage(payload, {
    title: 'About us',
    slug: 'about',
    meta: {
      title: 'About our study abroad counsellors',
      description:
        'Plan My Admission is a Mumbai study abroad counselling company that pairs free AI tools with experienced counsellors for students across India.',
    },
    layout: [
      {
        blockType: 'aboutHero',
        heading: 'Study abroad guidance for',
        highlight: 'every student.',
        subcopy:
          'We help students and families make confident, well-informed decisions about studying abroad, with the right guidance, tools and support at every step.',
        badges: [
          { label: 'Student-first approach' },
          { label: 'Support from shortlist to visa' },
          { label: 'Over 10 years of counselling' },
        ],
        image: campus,
      },
      {
        blockType: 'stats',
        stats: [
          { value: '10+ years', label: 'of counselling experience' },
          { value: '1,500+', label: 'partner universities' },
          { value: '3 lakh+', label: 'programmes to choose from' },
        ],
      },
      {
        blockType: 'story',
        heading: 'Our story',
        paragraphs: [
          {
            text: "Plan My Admission began with a simple idea: studying abroad shouldn't feel complicated, confusing or out of reach.",
          },
          {
            text: 'Students often face scattered information, generic university recommendations and uncertainty around important decisions. Finding reliable guidance should not be one more challenge in an already overwhelming process.',
          },
          {
            text: 'PMA brings together AI tools and human expertise to make study abroad guidance more accessible, more personal and easier to follow.',
          },
        ],
        image: session,
      },
      {
        blockType: 'cardGrid',
        shaded: true,
        heading: 'What we set out to fix',
        cards: [
          {
            icon: 'grid',
            title: 'Scattered information',
            description: 'Accurate information is spread across dozens of websites.',
          },
          {
            icon: 'users',
            title: 'Generic recommendations',
            description: 'Every student has a different background, budget and goal.',
          },
          {
            icon: 'help',
            title: 'Application uncertainty',
            description: 'It is hard to know what makes an application strong.',
          },
        ],
      },
      {
        blockType: 'cardGrid',
        heading: 'Technology plus human guidance',
        subcopy: 'Better decisions come from good tools and people who know the process.',
        cards: [
          {
            icon: 'bot',
            title: 'AI tools',
            description: 'For quick, specific answers at any hour.',
            points: [
              { text: 'Find universities suited to your profile' },
              { text: 'Get structured feedback on SOPs and essays' },
              { text: 'See what to improve first' },
            ],
          },
          {
            icon: 'users',
            title: 'Counsellors',
            description: 'For context, judgement and a personal view.',
            points: [
              { text: 'Guidance that fits your goals' },
              { text: 'Help with every application requirement' },
              { text: 'A clear next step at every stage' },
            ],
          },
        ],
      },
      {
        blockType: 'founder',
        heading: 'From our founder',
        quote:
          'Students deserve better than slow, expensive and generic advice that treats them like just another number.',
        name: 'Ram Nivas',
        role: 'Founder, Plan My Admission',
        image: founder,
      },
      {
        blockType: 'cardGrid',
        heading: 'What we value',
        cards: [
          {
            icon: 'user',
            title: 'Student first',
            description: 'Your goals drive everything we do.',
          },
          {
            icon: 'graduation',
            title: 'Expertise',
            description: 'Guidance from experienced counsellors.',
          },
          {
            icon: 'shield',
            title: 'Transparency',
            description: 'Clear and reliable advice, with the reasons behind it.',
          },
          {
            icon: 'route',
            title: 'Complete support',
            description: 'From choosing a university to your visa.',
          },
        ],
      },
      {
        blockType: 'cta',
        heading: 'Ready to plan your admission?',
        subcopy:
          "Your first counselling session is free. We'll look at your profile and your next steps together.",
        buttons: [
          { label: 'Talk to a counsellor', url: '/contact' },
          { label: 'Try the free tools', url: '/tools/university-match' },
        ],
      },
      { blockType: 'faqList', heading: 'About working with us', questions },
    ],
  })
}
