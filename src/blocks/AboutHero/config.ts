import type { Block } from 'payload'

export const AboutHero: Block = {
  slug: 'aboutHero',
  interfaceName: 'AboutHeroBlock',
  admin: { group: 'About' },
  fields: [
    { name: 'heading', type: 'text', required: true },
    { name: 'highlight', type: 'text' },
    { name: 'subcopy', type: 'textarea' },
    {
      name: 'badges',
      type: 'array',
      maxRows: 4,
      fields: [{ name: 'label', type: 'text', required: true }],
    },
    { name: 'image', type: 'upload', relationTo: 'media', required: true },
  ],
}
