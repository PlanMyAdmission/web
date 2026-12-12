import type { Block } from 'payload'

export const FeaturedUniversities: Block = {
  slug: 'featuredUniversities',
  interfaceName: 'FeaturedUniversitiesBlock',
  admin: { group: 'Home' },
  fields: [
    { name: 'heading', type: 'text', required: true },
    { name: 'subcopy', type: 'textarea' },
    {
      name: 'universities',
      type: 'array',
      required: true,
      fields: [
        {
          name: 'slug',
          type: 'text',
          required: true,
          admin: {
            description:
              'The last part of the page address, for example purdue-university. Photo and facts come from our university list.',
          },
        },
      ],
    },
  ],
}
