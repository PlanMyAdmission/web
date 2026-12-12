import type { Payload } from 'payload'

export async function seedAdmin(payload: Payload) {
  const adminEmail = process.env.SEED_ADMIN_EMAIL
  const adminPassword = process.env.SEED_ADMIN_PASSWORD

  if (!adminEmail || !adminPassword) {
    throw new Error('SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD must be set to seed the admin user')
  }

  const existing = await payload.find({
    collection: 'users',
    where: { email: { equals: adminEmail } },
    limit: 1,
  })
  if (existing.docs.length > 0) {
    payload.logger.info('Admin user already exists, skipping')
    return
  }

  await payload.create({
    collection: 'users',
    data: { name: 'PMA Admin', email: adminEmail, password: adminPassword },
  })
  payload.logger.info(`Created admin user: ${adminEmail}`)
}
