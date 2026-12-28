import type { Block } from 'payload'

export const Hero: Block = {
  slug: 'hero',
  interfaceName: 'HeroBlock',
  admin: { group: 'Home' },
  fields: [
    { name: 'heading', type: 'text', required: true },
    { name: 'highlight', type: 'text' },
    { name: 'subcopy', type: 'textarea' },
    {
      name: 'buttons',
      type: 'array',
      maxRows: 2,
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'url', type: 'text', required: true },
      ],
    },
    {
      name: 'contact',
      type: 'group',
      fields: [
        { name: 'label', type: 'text' },
        { name: 'url', type: 'text' },
      ],
    },
    { name: 'image', type: 'upload', relationTo: 'media', required: true },
  ],
}
