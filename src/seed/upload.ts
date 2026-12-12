import path from 'path'
import type { Payload } from 'payload'

import { assetsDir } from './paths'

export async function ensureUpload(payload: Payload, file: string, alt: string, credit?: string) {
  const found = await payload.find({
    collection: 'media',
    where: { filename: { equals: file } },
    limit: 1,
  })
  if (found.docs.length > 0) return found.docs[0].id
  const doc = await payload.create({
    collection: 'media',
    data: { alt, credit },
    filePath: path.join(assetsDir, file),
  })
  payload.logger.info(`Uploaded media: ${file}`)
  return doc.id
}
