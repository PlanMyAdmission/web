import type { Access } from 'payload'

import type { ServiceScope } from '@/constants/serviceAccounts'

export const hasScope =
  (scope: ServiceScope): Access =>
  ({ req: { user } }) =>
    user?.collection === 'service-accounts' && Boolean(user.scopes?.includes(scope))
