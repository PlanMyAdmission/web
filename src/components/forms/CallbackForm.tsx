'use client'

import { useState, type FormEvent } from 'react'

import { Button } from '@/components/ui/Button'
import { trackEvent } from '@/consent/tagManager'
import { postBackend } from '@/utilities/backend'
import { focusFirstError, readContact, type ContactErrors } from './contact'
import { ConsentFields, ContactFields } from './ContactFields'
import { EnquiryDone } from './EnquiryDone'
import styles from './forms.module.css'
import planStyles from './PlanForm.module.css'

export function CallbackForm({ whatsapp }: { whatsapp?: string }) {
  const [errors, setErrors] = useState<ContactErrors & { form?: string }>({})
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState(false)

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const element = event.currentTarget
    const { contact, errors: found } = readContact(new FormData(element))
    setErrors(found)
    if (Object.keys(found).length) return focusFirstError(element, found)

    setBusy(true)
    const { error } = await postBackend('lead', { ...contact, source: 'contact_form' })
    setBusy(false)
    if (error) return setErrors({ form: error.message })
    trackEvent('generate_lead', { lead_source: 'contact_form' })
    setDone(true)
  }

  if (done) return <EnquiryDone whatsapp={whatsapp} />

  return (
    <form className={planStyles.form} onSubmit={submit} data-clarity-mask="true" noValidate>
      <ContactFields errors={errors} />
      <ConsentFields
        label="Contact me about my study plans by WhatsApp, call or email"
        error={errors.contact}
      />
      {errors.form && (
        <p className={styles.alert} role="alert">
          {errors.form}
        </p>
      )}
      <Button type="submit" busy={busy} block arrow>
        {busy ? 'Sending your details' : 'Request a callback'}
      </Button>
    </form>
  )
}
