import type { Block } from 'payload'

import { iconField } from '@/fields/iconField'

export const WhyChoose: Block = {
  slug: 'whyChoose',
  interfaceName: 'WhyChooseBlock',
  admin: { group: 'Home' },
  fields: [
    { name: 'heading', type: 'text', required: true },
    { name: 'subcopy', type: 'textarea' },
    {
      name: 'points',
      type: 'array',
      required: true,
      fields: [
        iconField,
        { name: 'title', type: 'text', required: true },
        { name: 'description', type: 'textarea', required: true },
      ],
    },
    { name: 'image', type: 'upload', relationTo: 'media', required: true },
  ],
}
