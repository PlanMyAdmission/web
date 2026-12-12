import path from 'path'
import { fileURLToPath } from 'url'

const seedDir = path.dirname(fileURLToPath(import.meta.url))

export const assetsDir = path.join(seedDir, 'assets')
export const guidesDir = path.join(seedDir, 'guides')
