import type { Block } from 'payload'

export const Founder: Block = {
  slug: 'founder',
  interfaceName: 'FounderBlock',
  admin: { group: 'About' },
  fields: [
    { name: 'heading', type: 'text', required: true },
    { name: 'quote', type: 'textarea', required: true },
    { name: 'name', type: 'text', required: true },
    { name: 'role', type: 'text', required: true },
    { name: 'image', type: 'upload', relationTo: 'media', required: true },
  ],
}
