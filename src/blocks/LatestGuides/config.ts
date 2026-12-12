import type { Block } from 'payload'

export const LatestGuides: Block = {
  slug: 'latestGuides',
  interfaceName: 'LatestGuidesBlock',
  admin: { group: 'Home' },
  fields: [{ name: 'heading', type: 'text', required: true }],
}
