import { optionalCategoryIds, type ConsentChoice } from './categories'
import {
  CONSENT_VERSION,
  consentCookieString,
  readConsent,
  type StoredConsent,
} from './consentCookie'
import { expireCookies } from './expireCookies'
import { applyToTagManager } from './tagManager'
import { recordConsent } from '@/actions/recordConsent'

declare global {
  interface Navigator {
    globalPrivacyControl?: boolean
  }
}

type ConsentSnapshot = {
  ready: boolean
  consent: StoredConsent | null
  reopened: boolean
  globalPrivacyControl: boolean
}

const serverSnapshot: ConsentSnapshot = {
  ready: false,
  consent: null,
  reopened: false,
  globalPrivacyControl: false,
}

let snapshot: ConsentSnapshot | null = null
const listeners = new Set<() => void>()

function getSnapshot(): ConsentSnapshot {
  if (!snapshot) {
    snapshot = {
      ready: true,
      consent: readConsent(document.cookie),
      reopened: false,
      globalPrivacyControl: navigator.globalPrivacyControl === true,
    }
  }
  return snapshot
}

function update(next: Partial<ConsentSnapshot>) {
  snapshot = { ...getSnapshot(), ...next }
  for (const listener of listeners) listener()
}

export const consentStore = {
  subscribe(listener: () => void) {
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
    }
  },
  getSnapshot,
  getServerSnapshot: () => serverSnapshot,
}

export function startConsent() {
  const { consent } = getSnapshot()
  if (consent) applyToTagManager(consent)
}

export const reopenConsent = () => update({ reopened: true })
export const closeConsent = () => update({ reopened: false })

export async function saveConsent(choice: ConsentChoice) {
  const { consent: previous, globalPrivacyControl } = getSnapshot()
  const next: StoredConsent = {
    id: previous?.id ?? crypto.randomUUID(),
    version: CONSENT_VERSION,
    analytics: choice.analytics,
    marketing: choice.marketing && !globalPrivacyControl,
  }

  document.cookie = consentCookieString(next, location.protocol === 'https:')
  const recorded = recordConsent({
    consentId: next.id,
    analytics: next.analytics,
    marketing: next.marketing,
    globalPrivacyControl,
    policyVersion: CONSENT_VERSION,
  })
  applyToTagManager(next)

  const withdrawn = optionalCategoryIds.filter((id) => previous?.[id] && !next[id])
  if (withdrawn.length === 0) {
    update({ consent: next, reopened: false })
    return
  }

  expireCookies(withdrawn)
  try {
    await recorded
  } finally {
    location.reload()
  }
}
