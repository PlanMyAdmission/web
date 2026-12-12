import { noticeVersion } from '@/constants/enquiry'

export type ContactErrors = Partial<Record<'name' | 'phone' | 'email' | 'contact', string>>

export const text = (form: FormData, name: string) => String(form.get(name) ?? '').trim()

const validLength = (code: string, digits: string) =>
  code === '+91' ? digits.length === 10 : digits.length >= 7 && digits.length <= 12

export function readContact(form: FormData) {
  const name = text(form, 'name')
  const code = text(form, 'code')
  const digits = text(form, 'phone').replace(/\D/g, '')
  const email = text(form, 'email')
  const errors: ContactErrors = {}

  if (!name) errors.name = 'Enter your name'
  if (!validLength(code, digits))
    errors.phone = code === '+91' ? 'Enter a 10-digit mobile number' : 'Enter your mobile number'
  if (email && !/^\S+@\S+\.\S+$/.test(email))
    errors.email = 'Enter a valid email, or leave it empty'
  if (!form.get('contact')) errors.contact = 'Tick this so a counsellor can contact you'

  return {
    errors,
    contact: {
      name,
      phone: `${code}${digits}`,
      ...(email && { email }),
      source_page: window.location.pathname,
      consent: {
        contact: true,
        marketing: Boolean(form.get('marketing')),
        notice_version: noticeVersion,
      },
    },
  }
}

export function focusFirstError(form: HTMLFormElement, errors: object) {
  const names = Object.keys(errors)
  const field = Array.from(form.elements).find(
    (element) =>
      element instanceof HTMLElement && names.includes(element.getAttribute('name') ?? ''),
  )
  if (field instanceof HTMLElement) field.focus()
}
