import type { CollectionConfig } from 'payload'

import { isEditor } from '@/access/isEditor'

export const ConsentRecords: CollectionConfig = {
  slug: 'consent-records',
  admin: {
    useAsTitle: 'consentId',
    defaultColumns: ['consentId', 'analytics', 'marketing', 'policyVersion', 'createdAt'],
  },
  access: {
    read: isEditor,
    create: () => false,
    update: () => false,
    delete: isEditor,
  },
  fields: [
    { name: 'consentId', type: 'text', required: true, index: true },
    { name: 'analytics', type: 'checkbox', required: true },
    { name: 'marketing', type: 'checkbox', required: true },
    { name: 'globalPrivacyControl', type: 'checkbox', required: true },
    { name: 'policyVersion', type: 'number', required: true },
  ],
}
