import type { Payload } from 'payload'

import { studentPortal } from '@/constants/studentPortal'
import { upsertPage } from './page'
import { ensureUpload } from './upload'

const stories = [
  {
    name: 'Mansi Soni',
    university: 'University of North Texas',
    quote: 'Truly exceptional, with a smooth visa process and great coaching.',
    video: 'vpnCunS28oM',
    photo: 'student-mansi.jpg',
  },
  {
    name: 'Deepanshi',
    university: 'University of Greenwich',
    quote: 'So easy to work with. They are always available and keep me in the loop.',
    video: 'M7cM1c2qKmA',
    photo: 'student-deepanshi.jpg',
  },
  {
    name: 'Bhavesh Mathur',
    university: 'University of Bristol',
    quote: 'It has been a great journey from choosing the right university to the visa process.',
    video: '6Jcq9jwOya8',
    photo: 'student-bhavesh.jpg',
  },
  {
    name: 'Mitransh Saini',
    university: 'Anglia Ruskin University',
    quote: 'A personalised approach, with a team that is motivating and supportive.',
    video: 'Evyzp-rBRuA',
    photo: 'student-mitransh.jpg',
  },
]

const featured = [
  'university-of-manchester',
  'arizona-state-university',
  'university-of-toronto',
  'purdue-university',
  'monash-university',
  'technical-university-of-munich',
]

const questions = [
  {
    question: 'How do I choose the right university for studying abroad?',
    answer:
      'Start with your marks, test scores, budget and the career you want. Our AI university matchmaker turns these into reach, target and safe options, and a counsellor can check the list with you.',
  },
  {
    question: 'Which documents are usually needed for university applications?',
    answer:
      'Usually transcripts, an English test score (IELTS, TOEFL or PTE), a statement of purpose, letters of recommendation, a CV and your passport. Some courses also ask for GRE or GMAT scores, or a portfolio.',
  },
  {
    question: 'What are the main university intakes for international students?',
    answer:
      'Most countries have a main intake in September or the autumn, and many also accept students in January or spring. Some Australian and Canadian universities have a third intake in May or July.',
  },
  {
    question: 'Is the first counselling session free?',
    answer:
      'Yes. The Basic plan is free and includes an initial session. You pay only if you want a dedicated counsellor for your whole application, which is the Advantage plan.',
  },
]

export async function seedHome(payload: Payload) {
  const hero = await ensureUpload(
    payload,
    'hero-student.jpg',
    'A student holding a laptop on a university campus',
  )
  const why = await ensureUpload(
    payload,
    'why-student.jpg',
    'A student with a notebook on a university lawn',
  )
  const intro = await ensureUpload(
    payload,
    'intro-0Qoct60N6lY.jpg',
    'Title card of the Plan My Admission introduction video',
  )
  const storyCards = []
  for (const { video, photo, ...story } of stories)
    storyCards.push({
      ...story,
      videoUrl: `https://www.youtube.com/watch?v=${video}`,
      image: await ensureUpload(payload, photo, `${story.name}, a Plan My Admission student`),
    })

  await upsertPage(payload, {
    title: 'Home',
    slug: 'home',
    meta: {
      title: 'Plan My Admission: study abroad counselling for Indian students',
      description:
        'Plan your study abroad admission with free AI tools to shortlist universities and review your SOP, and counsellors who stay with you until your visa.',
    },
    layout: [
      {
        blockType: 'hero',
        heading: 'Your study abroad plan starts',
        highlight: 'here.',
        subcopy:
          'Free AI tools to shortlist universities and review your SOP, and a counsellor who stays with you until your visa.',
        buttons: [
          { label: 'Find my university', url: '/tools/university-match' },
          { label: 'Review my SOP', url: '/tools/document-review' },
        ],
        contact: { label: 'Talk to an expert', url: '/contact' },
        image: hero,
      },
      {
        blockType: 'stats',
        stats: [
          { value: '10+ years', label: 'of counselling experience' },
          { value: '1,500+', label: 'partner universities' },
          { value: '3 lakh+', label: 'programmes to choose from' },
          { value: '1-on-1', label: 'dedicated counsellor' },
        ],
      },
      {
        blockType: 'cta',
        heading: 'Search courses and follow your applications',
        subcopy:
          'Sign up for the student portal to look up courses, upload your documents and see where each application stands.',
        buttons: [
          { label: 'Sign up', url: studentPortal.signUp },
          { label: 'Log in', url: studentPortal.logIn },
        ],
      },
      {
        blockType: 'studentStories',
        heading: 'Hear it from our students',
        subcopy: 'Four students on getting their admits, in their own words.',
        stories: storyCards,
      },
      {
        blockType: 'whyChoose',
        heading: 'Why choose PMA?',
        subcopy:
          'Different goals, different paths. We help you find what fits you, with guidance at every step.',
        points: [
          {
            icon: 'user',
            title: 'Personalised guidance',
            description:
              'Recommendations that match your academic profile, goals and budget, not a generic list.',
          },
          {
            icon: 'globe',
            title: 'Options across the world',
            description:
              'The USA, UK, Canada, Australia, Germany and more, matched to your budget and intake.',
          },
          {
            icon: 'message',
            title: 'Experts when you need them',
            description:
              'Book time with a counsellor for a second opinion on your plan, essays or offers.',
          },
          {
            icon: 'send',
            title: 'Support from shortlist to visa',
            description:
              'From your shortlist to applications, offers and your visa, one team stays with you.',
          },
        ],
        image: why,
      },
      {
        blockType: 'enquiryForm',
        heading: "Let's build your study abroad plan",
        subcopy:
          'Share a few details and a counsellor will suggest the right courses, countries and universities.',
      },
      {
        blockType: 'videoFeature',
        heading: 'Plan your overseas admission with us',
        body: 'Our mentors and counsellors bring over a decade of hands-on experience helping students in India study abroad.',
        points: [
          {
            icon: 'bot',
            title: 'Free AI tools',
            description: 'A university shortlist built from your own marks and budget.',
          },
          {
            icon: 'users',
            title: 'Personal support',
            description: 'One-on-one counselling for the right country, course and university.',
          },
          {
            icon: 'layers',
            title: 'One plan for everything',
            description: 'Tests, essays, applications, scholarships and visa in one timeline.',
          },
        ],
        button: { label: 'Book a free consultation', url: '/contact' },
        videoUrl: 'https://www.youtube.com/watch?v=0Qoct60N6lY',
        videoTitle: 'Start your study abroad journey with Plan My Admission',
        image: intro,
      },
      {
        blockType: 'steps',
        heading: 'From first idea to offer in four steps',
        subcopy: 'A guided process to help you plan, prepare and apply to universities abroad.',
        steps: [
          {
            icon: 'bot',
            title: 'Try a free tool',
            description:
              'Shortlist universities or check your SOP in a few minutes, no account needed.',
          },
          {
            icon: 'message',
            title: 'Talk to a counsellor',
            description:
              'A one-on-one session on your shortlist, SOP, recommendation letters and scholarships.',
          },
          {
            icon: 'list',
            title: 'Finalise your list',
            description:
              'Agree on reach, target and safe universities, with one timeline for every deadline.',
          },
          {
            icon: 'send',
            title: 'Apply and get ready to fly',
            description: 'We help with your applications, offers, interviews and student visa.',
          },
        ],
      },
      {
        blockType: 'featuredUniversities',
        heading: 'Universities to explore',
        subcopy: 'Start with these, or search over 1,200 more in 11 countries.',
        universities: featured.map((slug) => ({ slug })),
      },
      { blockType: 'latestGuides', heading: 'Guides to help you apply' },
      { blockType: 'faqList', heading: 'Study abroad questions', questions },
    ],
  })
}
