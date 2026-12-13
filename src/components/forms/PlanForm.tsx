'use client'

import { CalendarDays, Check, Globe } from 'lucide-react'
import { useState, type FormEvent } from 'react'

import { Button } from '@/components/ui/Button'
import { trackEvent } from '@/consent/tagManager'
import { destinations, studyLevels, undecided } from '@/constants/enquiry'
import { postBackend } from '@/utilities/backend'
import { focusFirstError, readContact, text, type ContactErrors } from './contact'
import { ConsentFields, ContactFields } from './ContactFields'
import { EnquiryDone } from './EnquiryDone'
import { SelectField } from './Field'
import styles from './forms.module.css'
import { OptionTiles } from './OptionTiles'
import planStyles from './PlanForm.module.css'

const toOptions = (values: readonly string[]) =>
  [...values, undecided].map((value) => ({ value, label: value }))

const promises = [
  'Personalised guidance',
  'Course and university suggestions',
  'Next steps from our experts',
]

type Errors = ContactErrors & { country?: string; intake?: string; form?: string }

export function PlanForm({ intakes, whatsapp }: { intakes: string[]; whatsapp?: string }) {
  const [errors, setErrors] = useState<Errors>({})
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState(false)

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const element = event.currentTarget
    const form = new FormData(element)
    const { contact, errors: contactErrors } = readContact(form)
    const country = text(form, 'country')
    const intake = text(form, 'intake')
    const found: Errors = {
      ...(!country && { country: 'Pick a destination, or choose not sure yet' }),
      ...(!intake && { intake: 'Pick an intake, or choose not sure yet' }),
      ...contactErrors,
    }
    setErrors(found)
    if (Object.keys(found).length) return focusFirstError(element, found)

    setBusy(true)
    const { error } = await postBackend('lead', {
      ...contact,
      source: 'plan_form',
      study_level: text(form, 'level'),
      country,
      intake,
    })
    setBusy(false)
    if (error) return setErrors({ form: error.message })
    trackEvent('generate_lead', { lead_source: 'plan_form' })
    setDone(true)
  }

  if (done) return <EnquiryDone whatsapp={whatsapp} />

  return (
    <form className={planStyles.form} onSubmit={submit} data-clarity-mask="true" noValidate>
      <OptionTiles
        name="level"
        legend="I want to pursue a"
        options={studyLevels}
        defaultValue="postgraduate"
      />
      <div className={styles.row}>
        <SelectField
          name="country"
          label="Preferred study destination"
          icon={Globe}
          placeholder="Select a country"
          options={toOptions(destinations)}
          error={errors.country}
        />
        <SelectField
          name="intake"
          label="Target intake"
          icon={CalendarDays}
          placeholder="Select intake"
          options={toOptions(intakes)}
          error={errors.intake}
        />
      </div>
      <ContactFields errors={errors} />
      <ConsentFields
        label="Contact me about my plan on WhatsApp, call or email"
        error={errors.contact}
      />
      {errors.form && (
        <p className={styles.alert} role="alert">
          {errors.form}
        </p>
      )}
      <Button type="submit" size="large" busy={busy} block arrow>
        {busy ? 'Sending your plan request' : 'Get my free study abroad plan'}
      </Button>
      <ul className={planStyles.promises}>
        {promises.map((promise) => (
          <li key={promise}>
            <Check size={16} strokeWidth={2.6} aria-hidden="true" />
            {promise}
          </li>
        ))}
      </ul>
    </form>
  )
}
