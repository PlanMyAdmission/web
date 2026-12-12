import 'dotenv/config'

import { getPayload } from '@/utilities/getPayload'
import { seedAboutPage } from './about'
import { seedAdmin } from './admin'
import { seedGlobals } from './globals'
import { seedHome } from './home'
import { seedPosts } from './posts'
import { seedPricingPage } from './pricing'

async function seed() {
  const payload = await getPayload()

  await seedAdmin(payload)
  await seedGlobals(payload)
  await seedPosts(payload)
  await seedHome(payload)
  await seedAboutPage(payload)
  await seedPricingPage(payload)

  payload.logger.info('Seed complete')
  process.exit(0)
}

seed().catch((err) => {
  console.error(err)
  process.exit(1)
})
