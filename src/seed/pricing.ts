import type { Payload } from 'payload'

import { upsertPage } from './page'

const toFeatures = (features: string[]) => features.map((text) => ({ text }))

const row = (feature: string, ...values: string[]) => ({
  feature,
  values: values.map((text) => ({ text })),
})

const basic = [
  'A free first counselling session to explore your goals',
  'Up to 2 personal counselling sessions',
  'University and course recommendations to get you started',
  'Help with applications to up to 2 universities',
  'Student portal access for 20 days',
  'Support by chat and email',
]

const advantage = [
  'A dedicated counsellor until your intake',
  'University and course recommendations, checked by a counsellor',
  'Complete application help for up to 6 universities',
  'Counsellor review of your SOP, essays and CV',
  'Coaching for university and visa interviews',
  'Guidance on scholarships and financial aid',
  'Student portal with tracking until your intake',
  'Webinars and interactive sessions',
]

const questions = [
  {
    question: 'What costs should I budget for when applying abroad?',
    answer:
      'Application and test fees, the visa fee, tuition, living costs, health cover and travel. Tuition and living costs are the largest share. Your counsellor estimates both in lakh for each university on your list.',
  },
  {
    question: 'Are university application fees included?',
    answer:
      'No. You pay application fees straight to each university. They vary by country and course, and some universities waive them.',
  },
  {
    question: 'Can I get a refund on the Advantage plan?',
    answer:
      "You can ask for a refund within 7 days of payment. Refunds are at Plan My Admission's discretion.",
  },
  {
    question: 'Can scholarships lower the cost of studying abroad?',
    answer:
      'Yes. Merit scholarships and fee waivers lower tuition, and assistantships and bursaries can cover living costs. They have their own deadlines, so Advantage includes guidance on which to apply for and when.',
  },
]

export async function seedPricingPage(payload: Payload) {
  await upsertPage(payload, {
    title: 'Pricing',
    slug: 'pricing',
    meta: {
      title: 'Study abroad counselling fees',
      description:
        'Start free with two counselling sessions, or get a dedicated counsellor from shortlist to visa for ₹14,999, paid once. Compare both plans.',
    },
    layout: [
      {
        blockType: 'pricingPlans',
        heading: 'Simple, fixed pricing',
        subcopy:
          'Start free, or get a dedicated counsellor from shortlist to visa for one fixed fee.',
        plans: [
          {
            name: 'Basic',
            description: 'Explore your options and get early guidance.',
            price: 0,
            priceNote: 'free, no card needed',
            features: toFeatures(basic),
            button: { label: 'Start free', url: '/contact' },
          },
          {
            name: 'Advantage',
            description: 'End-to-end support to plan, prepare and apply with confidence.',
            price: 14999,
            priceNote: 'one-time payment',
            highlighted: true,
            terms:
              "Ask for a refund within 7 days of payment. Refunds are at Plan My Admission's discretion.",
            features: toFeatures(advantage),
            button: { label: 'Choose Advantage', url: '/contact' },
          },
        ],
        comparison: [
          row('Counselling', 'Up to 2 sessions', 'Dedicated counsellor until your intake'),
          row('Applications', 'Up to 2 universities', 'Up to 6 universities'),
          row('SOP, essay and CV', 'Free AI tools', 'Counsellor review with detailed feedback'),
          row('Student portal', '20 days', 'Until your intake'),
          row('Interview and visa coaching', 'Not included', 'Included'),
          row('Scholarship guidance', 'Not included', 'Included'),
        ],
      },
      { blockType: 'faqList', heading: 'Questions about costs', questions },
    ],
  })
}
