import type { GlobalConfig } from 'payload'

import { isEditor } from '@/access/isEditor'
import { socialPlatforms } from '@/constants/socialPlatforms'
import { revalidateGlobal } from '@/utilities/revalidate'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  access: {
    read: () => true,
    update: isEditor,
  },
  hooks: { afterChange: [revalidateGlobal('global-site-settings')] },
  fields: [
    {
      name: 'siteName',
      type: 'text',
      required: true,
      defaultValue: 'Plan My Admission',
    },
    {
      name: 'defaultMeta',
      type: 'group',
      fields: [
        { name: 'title', type: 'text' },
        { name: 'description', type: 'textarea' },
        { name: 'image', type: 'upload', relationTo: 'media' },
      ],
    },
    {
      name: 'contact',
      type: 'group',
      fields: [
        { name: 'legalName', type: 'text' },
        { name: 'email', type: 'email' },
        {
          name: 'phone',
          type: 'text',
          admin: { description: 'With the country code, for example +91 98765 43210' },
        },
        { name: 'streetAddress', type: 'text' },
        { name: 'city', type: 'text' },
        { name: 'region', type: 'text' },
        { name: 'postalCode', type: 'text' },
        { name: 'mapUrl', label: 'Map URL', type: 'text' },
      ],
    },
    {
      name: 'socialLinks',
      type: 'array',
      fields: [
        {
          name: 'platform',
          type: 'select',
          required: true,
          options: [...socialPlatforms],
        },
        { name: 'url', type: 'text', required: true },
      ],
    },
  ],
}
