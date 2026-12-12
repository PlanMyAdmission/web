import type { Block } from 'payload'

export const StudentStories: Block = {
  slug: 'studentStories',
  interfaceName: 'StudentStoriesBlock',
  admin: { group: 'Home' },
  fields: [
    { name: 'heading', type: 'text', required: true },
    { name: 'subcopy', type: 'textarea' },
    {
      name: 'stories',
      type: 'array',
      required: true,
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'university', type: 'text', required: true },
        { name: 'quote', type: 'textarea' },
        { name: 'videoUrl', label: 'YouTube URL', type: 'text', required: true },
        { name: 'image', type: 'upload', relationTo: 'media', required: true },
      ],
    },
  ],
}
