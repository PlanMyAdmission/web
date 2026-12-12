import type { Field } from 'payload'

import { iconNames } from '@/constants/icons'

export const iconField: Field = {
  name: 'icon',
  type: 'select',
  required: true,
  options: [...iconNames],
}
