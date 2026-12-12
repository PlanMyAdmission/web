import type { Block } from 'payload'

import { iconField } from '@/fields/iconField'

export const CardGrid: Block = {
  slug: 'cardGrid',
  interfaceName: 'CardGridBlock',
  fields: [
    { name: 'heading', type: 'text', required: true },
    { name: 'subcopy', type: 'textarea' },
    { name: 'shaded', type: 'checkbox', defaultValue: false },
    {
      name: 'cards',
      type: 'array',
      required: true,
      maxRows: 6,
      fields: [
        iconField,
        { name: 'title', type: 'text', required: true },
        { name: 'description', type: 'textarea', required: true },
        {
          name: 'points',
          type: 'array',
          fields: [{ name: 'text', type: 'text', required: true }],
        },
      ],
    },
  ],
}
