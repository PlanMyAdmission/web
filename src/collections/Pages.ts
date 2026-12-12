import type { CollectionConfig } from 'payload'

import { isEditor } from '@/access/isEditor'
import { publishedOrEditor } from '@/access/publishedOrEditor'
import { AboutHero } from '@/blocks/AboutHero/config'
import { CardGrid } from '@/blocks/CardGrid/config'
import { CTA } from '@/blocks/CTA/config'
import { EnquiryForm } from '@/blocks/EnquiryForm/config'
import { FaqList } from '@/blocks/FaqList/config'
import { FeaturedUniversities } from '@/blocks/FeaturedUniversities/config'
import { Founder } from '@/blocks/Founder/config'
import { Hero } from '@/blocks/Hero/config'
import { LatestGuides } from '@/blocks/LatestGuides/config'
import { PricingPlans } from '@/blocks/PricingPlans/config'
import { RichText } from '@/blocks/RichText/config'
import { Stats } from '@/blocks/Stats/config'
import { Steps } from '@/blocks/Steps/config'
import { Story } from '@/blocks/Story/config'
import { StudentStories } from '@/blocks/StudentStories/config'
import { VideoFeature } from '@/blocks/VideoFeature/config'
import { WhyChoose } from '@/blocks/WhyChoose/config'
import { slugField } from '@/fields/slug'
import { revalidatePage, revalidatePageDelete } from '@/utilities/revalidate'

const serverURL = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'
const previewPath = (slug: string) => (slug === 'home' ? '/' : `/${slug}`)

export const Pages: CollectionConfig = {
  slug: 'pages',
  access: {
    read: publishedOrEditor,
    create: isEditor,
    update: isEditor,
    delete: isEditor,
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', '_status', 'updatedAt'],
    livePreview: {
      url: ({ data }) =>
        `${serverURL}/next/preview?path=${encodeURIComponent(previewPath(String(data?.slug ?? '')))}`,
    },
    preview: (data) =>
      `${serverURL}/next/preview?path=${encodeURIComponent(previewPath(String(data?.slug ?? '')))}`,
  },
  versions: {
    drafts: { autosave: { interval: 300 }, schedulePublish: true },
    maxPerDoc: 50,
  },
  hooks: {
    afterChange: [revalidatePage],
    afterDelete: [revalidatePageDelete],
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    slugField('title'),
    {
      name: 'layout',
      type: 'blocks',
      required: true,
      blocks: [
        AboutHero,
        CardGrid,
        CTA,
        EnquiryForm,
        FaqList,
        FeaturedUniversities,
        Founder,
        Hero,
        LatestGuides,
        PricingPlans,
        RichText,
        Stats,
        Steps,
        Story,
        StudentStories,
        VideoFeature,
        WhyChoose,
      ],
    },
    {
      name: 'meta',
      type: 'group',
      admin: { position: 'sidebar' },
      fields: [
        { name: 'title', type: 'text' },
        { name: 'description', type: 'textarea' },
        { name: 'image', type: 'upload', relationTo: 'media' },
      ],
    },
  ],
}
