import type { CollectionConfig } from 'payload'

import { isEditor, isEditorField } from '@/access/isEditor'
import { publishedOrEditor } from '@/access/publishedOrEditor'
import { seoMeta } from '@/fields/seoMeta'
import { slugField } from '@/fields/slug'
import { revalidateTagged, revalidateTaggedDelete } from '@/utilities/revalidate'

const serverURL = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'

export const Posts: CollectionConfig = {
  slug: 'posts',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'publishedAt', '_status', 'updatedAt'],
    livePreview: {
      url: ({ data }) =>
        `${serverURL}/next/preview?path=${encodeURIComponent(`/blog/${data?.slug ?? ''}`)}`,
    },
  },
  access: {
    read: publishedOrEditor,
    create: isEditor,
    update: isEditor,
    delete: isEditor,
  },
  versions: { drafts: true, maxPerDoc: 30 },
  hooks: {
    afterChange: [revalidateTagged('posts')],
    afterDelete: [revalidateTaggedDelete('posts')],
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    slugField('title'),
    { name: 'publishedAt', type: 'date', admin: { position: 'sidebar' } },
    { name: 'heroImage', type: 'upload', relationTo: 'media' },
    { name: 'excerpt', type: 'textarea' },
    { name: 'content', type: 'richText' },
    { name: 'author', type: 'relationship', relationTo: 'users' },
    { name: 'categories', type: 'relationship', relationTo: 'categories', hasMany: true },
    {
      name: 'faqs',
      label: 'FAQs',
      type: 'array',
      fields: [
        { name: 'question', type: 'text', required: true },
        { name: 'answer', type: 'textarea', required: true },
      ],
    },
    {
      name: 'sources',
      type: 'array',
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'url', label: 'URL', type: 'text', required: true },
      ],
    },
    {
      name: 'origin',
      type: 'select',
      options: [
        { label: 'Written by the team', value: 'team' },
        { label: 'Drafted by the blog writer', value: 'writer' },
      ],
      defaultValue: 'team',
      access: { read: isEditorField },
      admin: { position: 'sidebar', readOnly: true },
    },
    {
      name: 'reviewNotes',
      label: 'Check before publishing',
      type: 'array',
      access: { read: isEditorField },
      admin: { condition: (data) => data?.origin === 'writer' },
      fields: [{ name: 'note', type: 'textarea', required: true }],
    },
    seoMeta,
  ],
}
