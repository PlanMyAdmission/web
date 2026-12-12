import type { Block } from 'payload'

import { iconField } from '@/fields/iconField'

export const Steps: Block = {
  slug: 'steps',
  interfaceName: 'StepsBlock',
  admin: { group: 'Home' },
  fields: [
    { name: 'heading', type: 'text', required: true },
    { name: 'subcopy', type: 'textarea' },
    {
      name: 'steps',
      type: 'array',
      required: true,
      fields: [
        iconField,
        { name: 'title', type: 'text', required: true },
        { name: 'description', type: 'textarea', required: true },
      ],
    },
  ],
}
