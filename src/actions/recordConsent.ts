'use server'

import { CONSENT_VERSION } from '@/consent/consentCookie'
import { getPayload } from '@/utilities/getPayload'

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/

type ConsentInput = {
  consentId: unknown
  analytics: unknown
  marketing: unknown
  globalPrivacyControl: unknown
  policyVersion: unknown
}

export async function recordConsent(input: ConsentInput) {
  const { consentId, analytics, marketing, globalPrivacyControl, policyVersion } = input

  if (
    typeof consentId !== 'string' ||
    !UUID_RE.test(consentId) ||
    typeof analytics !== 'boolean' ||
    typeof marketing !== 'boolean' ||
    typeof globalPrivacyControl !== 'boolean' ||
    policyVersion !== CONSENT_VERSION
  )
    return

  const payload = await getPayload()
  await payload.create({
    collection: 'consent-records',
    data: { consentId, analytics, marketing, globalPrivacyControl, policyVersion },
  })
}
