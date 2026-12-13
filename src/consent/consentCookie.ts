import type { ConsentChoice } from './categories'

const CONSENT_COOKIE = 'pma_consent'
export const CONSENT_VERSION = 1

const MAX_AGE_SECONDS = 60 * 60 * 24 * 182

export type StoredConsent = ConsentChoice & {
  id: string
  version: number
}

const isStoredConsent = (value: unknown): value is StoredConsent => {
  if (typeof value !== 'object' || value === null) return false
  const { id, version, analytics, marketing } = value as Record<string, unknown>
  return (
    typeof id === 'string' &&
    version === CONSENT_VERSION &&
    typeof analytics === 'boolean' &&
    typeof marketing === 'boolean'
  )
}

export function readConsent(cookies: string): StoredConsent | null {
  const prefix = `${CONSENT_COOKIE}=`
  const raw = cookies
    .split('; ')
    .find((pair) => pair.startsWith(prefix))
    ?.slice(prefix.length)
  if (!raw) return null

  try {
    const value: unknown = JSON.parse(decodeURIComponent(raw))
    return isStoredConsent(value) ? value : null
  } catch {
    return null
  }
}

export function consentCookieString(consent: StoredConsent, secure: boolean): string {
  const attributes = ['Path=/', `Max-Age=${MAX_AGE_SECONDS}`, 'SameSite=Lax']
  if (secure) attributes.push('Secure')
  return [`${CONSENT_COOKIE}=${encodeURIComponent(JSON.stringify(consent))}`, ...attributes].join(
    '; ',
  )
}
