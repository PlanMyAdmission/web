import type { Endpoint } from 'payload'

import { ingestPost } from './ingestPost'
import { listPosts } from './listPosts'

export const v1Endpoints: Endpoint[] = [listPosts, ingestPost]
