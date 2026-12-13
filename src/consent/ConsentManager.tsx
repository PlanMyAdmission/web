'use client'

import { useEffect, useSyncExternalStore } from 'react'

import { ConsentCard } from './ConsentCard'
import { consentStore, startConsent } from './consentStore'

export function ConsentManager() {
  const { ready, consent, reopened, globalPrivacyControl } = useSyncExternalStore(
    consentStore.subscribe,
    consentStore.getSnapshot,
    consentStore.getServerSnapshot,
  )

  useEffect(() => {
    startConsent()
  }, [])

  if (!ready || (consent && !reopened)) return null

  return (
    <ConsentCard
      key={reopened ? 'reopened' : 'first-visit'}
      consent={consent}
      reopened={reopened}
      globalPrivacyControl={globalPrivacyControl}
    />
  )
}
