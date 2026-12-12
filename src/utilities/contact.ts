import type { SiteSetting } from '@/payload-types'

const digits = (phone: string) => phone.replace(/[^\d]/g, '')

export const phoneUrl = (phone: string) => `tel:+${digits(phone)}`

export const whatsappUrl = (phone: string) => `https://wa.me/${digits(phone)}`

export const addressLine = (contact: SiteSetting['contact']) =>
  [contact?.streetAddress, [contact?.city, contact?.postalCode].filter(Boolean).join(' ')]
    .filter(Boolean)
    .join(', ')
