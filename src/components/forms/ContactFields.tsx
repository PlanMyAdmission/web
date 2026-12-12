import { Mail, UserRound } from 'lucide-react'
import Link from 'next/link'

import { dialCodes } from '@/constants/enquiry'
import type { ContactErrors } from './contact'
import { Field, FieldError, TextField } from './Field'
import styles from './forms.module.css'

export function ContactFields({ errors }: { errors: ContactErrors }) {
  return (
    <>
      <div className={styles.row}>
        <TextField
          name="name"
          label="Full name"
          icon={UserRound}
          autoComplete="name"
          error={errors.name}
        />
        <TextField
          name="email"
          label="Email"
          icon={Mail}
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          error={errors.email}
          optional
        />
      </div>
      <Field name="phone" label="WhatsApp number" error={errors.phone}>
        <div className={styles.phone}>
          <select
            className={styles.input}
            name="code"
            aria-label="Country code"
            autoComplete="tel-country-code"
          >
            {dialCodes.map((code) => (
              <option key={code}>{code}</option>
            ))}
          </select>
          <input
            className={styles.input}
            id="phone"
            name="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            placeholder="98765 43210"
            aria-required
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
          />
        </div>
      </Field>
    </>
  )
}

export function ConsentFields({ label, error }: { label: string; error?: string }) {
  return (
    <div className={styles.stack}>
      <label className={styles.check}>
        <input
          type="checkbox"
          name="contact"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'contact-error' : undefined}
        />
        {label}
      </label>
      <FieldError name="contact" error={error} />
      <label className={styles.check}>
        <input type="checkbox" name="marketing" />
        Also send me tips and updates (optional)
      </label>
      <p className={styles.hint}>
        No spam calls. <Link href="/privacy">How we use your details</Link>
      </p>
    </div>
  )
}
