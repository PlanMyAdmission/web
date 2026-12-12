import type { PayloadRequest } from 'payload'

import { hasScope } from '@/access/hasScope'

export const isContentWriter = (req: PayloadRequest) => hasScope('content:post')({ req }) === true
