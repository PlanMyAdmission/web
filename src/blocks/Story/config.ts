import type { Block } from 'payload'

export const Story: Block = {
  slug: 'story',
  interfaceName: 'StoryBlock',
  admin: { group: 'About' },
  fields: [
    { name: 'heading', type: 'text', required: true },
    {
      name: 'paragraphs',
      type: 'array',
      required: true,
      fields: [{ name: 'text', type: 'textarea', required: true }],
    },
    { name: 'image', type: 'upload', relationTo: 'media', required: true },
  ],
}
