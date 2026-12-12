import type { Block } from 'payload'

import { iconField } from '@/fields/iconField'

export const VideoFeature: Block = {
  slug: 'videoFeature',
  interfaceName: 'VideoFeatureBlock',
  admin: { group: 'Home' },
  fields: [
    { name: 'heading', type: 'text', required: true },
    { name: 'body', type: 'textarea' },
    {
      name: 'points',
      type: 'array',
      fields: [
        iconField,
        { name: 'title', type: 'text', required: true },
        { name: 'description', type: 'textarea', required: true },
      ],
    },
    {
      name: 'button',
      type: 'group',
      fields: [
        { name: 'label', type: 'text' },
        { name: 'url', type: 'text' },
      ],
    },
    { name: 'videoUrl', label: 'YouTube URL', type: 'text', required: true },
    { name: 'videoTitle', type: 'text', required: true },
    { name: 'image', type: 'upload', relationTo: 'media', required: true },
  ],
}
