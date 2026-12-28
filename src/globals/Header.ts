import type { GlobalConfig } from 'payload'

import { isEditor } from '@/access/isEditor'
import { revalidateGlobal } from '@/utilities/revalidate'

export const Header: GlobalConfig = {
  slug: 'header',
  access: {
    read: () => true,
    update: isEditor,
  },
  hooks: { afterChange: [revalidateGlobal('global-header')] },
  fields: [
    {
      name: 'navItems',
      type: 'array',
      maxRows: 8,
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
        },
        {
          name: 'url',
          type: 'text',
          admin: { description: 'Leave empty to open a menu of the links below.' },
          validate: (value: unknown, { siblingData }: { siblingData: { links?: unknown[] } }) =>
            Boolean(value) || Boolean(siblingData.links?.length) || 'Add a URL or some links.',
        },
        {
          name: 'links',
          type: 'array',
          maxRows: 6,
          fields: [
            {
              name: 'label',
              type: 'text',
              required: true,
            },
            {
              name: 'url',
              type: 'text',
              required: true,
            },
            {
              name: 'description',
              type: 'text',
            },
          ],
        },
      ],
    },
    {
      name: 'cta',
      type: 'group',
      fields: [
        {
          name: 'label',
          type: 'text',
        },
        {
          name: 'url',
          type: 'text',
        },
      ],
    },
  ],
}
