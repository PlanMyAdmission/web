import type { Block } from 'payload'

export const PricingPlans: Block = {
  slug: 'pricingPlans',
  interfaceName: 'PricingPlansBlock',
  admin: { group: 'Pricing' },
  fields: [
    { name: 'heading', type: 'text', required: true },
    { name: 'subcopy', type: 'textarea' },
    {
      name: 'plans',
      type: 'array',
      required: true,
      maxRows: 3,
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'description', type: 'textarea', required: true },
        { name: 'price', label: 'Price in rupees', type: 'number', min: 0, required: true },
        { name: 'priceNote', type: 'text', required: true },
        { name: 'highlighted', type: 'checkbox', defaultValue: false },
        { name: 'terms', type: 'textarea' },
        {
          name: 'features',
          type: 'array',
          required: true,
          fields: [{ name: 'text', type: 'text', required: true }],
        },
        {
          name: 'button',
          type: 'group',
          fields: [
            { name: 'label', type: 'text', required: true },
            { name: 'url', type: 'text', required: true },
          ],
        },
      ],
    },
    {
      name: 'comparison',
      type: 'array',
      fields: [
        { name: 'feature', type: 'text', required: true },
        {
          name: 'values',
          type: 'array',
          required: true,
          admin: { description: 'One value for each plan, in the same order' },
          fields: [{ name: 'text', type: 'text', required: true }],
        },
      ],
    },
  ],
}
