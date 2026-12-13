'use client'

import { X } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useRef, useState, type FormEvent } from 'react'

import { choiceForAll, visibleCategories } from './categories'
import { Button } from '@/components/ui/Button'
import { ConsentChoices } from './ConsentChoices'
import type { StoredConsent } from './consentCookie'
import { closeConsent, saveConsent } from './consentStore'
import styles from './ConsentCard.module.css'

const trackers = new Intl.ListFormat('en-IN', { type: 'conjunction' }).format(
  visibleCategories
    .filter((category) => !category.required)
    .flatMap((category) => category.vendors.map((vendor) => vendor.name)),
)

export function ConsentCard({
  consent,
  reopened,
  globalPrivacyControl,
}: {
  consent: StoredConsent | null
  reopened: boolean
  globalPrivacyControl: boolean
}) {
  const [expanded, setExpanded] = useState(reopened)
  const heading = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (!reopened) return
    heading.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeConsent()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [reopened])

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const choices = new FormData(event.currentTarget)
    saveConsent({ analytics: choices.has('analytics'), marketing: choices.has('marketing') })
  }

  return (
    <section className={styles.card} aria-labelledby="consent-heading" data-consent-card="">
      <form className={styles.form} onSubmit={onSubmit}>
        <div className={styles.head}>
          <h2 id="consent-heading" ref={heading} tabIndex={-1} className={styles.title}>
            {reopened ? 'Cookie settings' : 'Cookies on Plan My Admission'}
          </h2>
          {reopened && (
            <button
              type="button"
              className={styles.close}
              onClick={closeConsent}
              aria-label="Close cookie settings"
            >
              <X aria-hidden="true" size={18} />
            </button>
          )}
        </div>
        <p className={styles.text}>
          We use cookies to keep this site working and, if you allow it, to see how it is used with{' '}
          {trackers}. <Link href="/privacy#cookies-and-tracking">Cookie policy</Link>
        </p>
        {expanded && (
          <ConsentChoices
            consent={consent}
            globalPrivacyControl={globalPrivacyControl}
            focusFirstChoice={!reopened}
          />
        )}
        <div className={styles.actions}>
          {expanded ? (
            <Button type="submit" variant="secondary" size="small" block>
              Save choices
            </Button>
          ) : (
            <Button
              variant="secondary"
              size="small"
              block
              onClick={() => saveConsent(choiceForAll(false))}
            >
              Reject all
            </Button>
          )}
          <Button size="small" block onClick={() => saveConsent(choiceForAll(true))}>
            Accept all
          </Button>
        </div>
        {!expanded && (
          <button type="button" className={styles.customize} onClick={() => setExpanded(true)}>
            Customize
          </button>
        )}
      </form>
    </section>
  )
}
