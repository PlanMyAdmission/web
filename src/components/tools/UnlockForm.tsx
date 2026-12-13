'use client'

import { useState, type FormEvent } from 'react'

import { focusFirstError, readContact, type ContactErrors } from '@/components/forms/contact'
import { ConsentFields, ContactFields } from '@/components/forms/ContactFields'
import formStyles from '@/components/forms/forms.module.css'
import { Button } from '@/components/ui/Button'
import { trackEvent } from '@/consent/tagManager'
import type { RunSummary } from '@/types/tools'
import { postBackend } from '@/utilities/backend'
import styles from './UnlockForm.module.css'

export function UnlockForm<Run extends Pick<RunSummary, 'tool'>>({
  runId,
  heading,
  description,
  action,
  onUnlock,
}: {
  runId: string
  heading: string
  description: string
  action: string
  onUnlock: (run: Run) => void
}) {
  const [errors, setErrors] = useState<ContactErrors & { form?: string }>({})
  const [busy, setBusy] = useState(false)

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const element = event.currentTarget
    const { contact, errors: found } = readContact(new FormData(element))
    setErrors(found)
    if (Object.keys(found).length) return focusFirstError(element, found)

    setBusy(true)
    const { data, error } = await postBackend<Run>(`tools/runs/${runId}/unlock`, contact)
    setBusy(false)
    if (error) return setErrors({ form: error.message })
    trackEvent('generate_lead', { lead_source: data.tool })
    onUnlock(data)
  }

  return (
    <form className={styles.form} onSubmit={submit} noValidate>
      <div>
        <h2>{heading}</h2>
        <p>{description}</p>
      </div>
      <ContactFields errors={errors} />
      <ConsentFields
        label="Contact me about this by WhatsApp, call or email"
        error={errors.contact}
      />
      {errors.form && (
        <p className={formStyles.alert} role="alert">
          {errors.form}
        </p>
      )}
      <Button type="submit" busy={busy} block>
        {action}
      </Button>
    </form>
  )
}
