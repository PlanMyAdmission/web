import type { LucideIcon } from 'lucide-react'
import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes } from 'react'

import styles from './forms.module.css'

type Shared = {
  name: string
  label: string
  icon?: LucideIcon
  hint?: string
  error?: string
  optional?: boolean
}

const describedBy = ({ name, hint, error }: Pick<Shared, 'name' | 'hint' | 'error'>) =>
  [hint && `${name}-hint`, error && `${name}-error`].filter(Boolean).join(' ') || undefined

export function FieldError({ name, error }: { name: string; error?: string }) {
  if (!error) return null
  return (
    <span className={styles.error} id={`${name}-error`} role="alert">
      {error}
    </span>
  )
}

export function Field({
  name,
  label,
  hint,
  error,
  optional,
  children,
}: Shared & { children: ReactNode }) {
  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={name}>
        {label}{' '}
        {optional ? (
          <span className={styles.optional}>(optional)</span>
        ) : (
          <span className={styles.required} aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {hint && (
        <span className={styles.hint} id={`${name}-hint`}>
          {hint}
        </span>
      )}
      <FieldError name={name} error={error} />
    </div>
  )
}

export function TextField({
  icon: Glyph,
  ...props
}: Shared & Omit<InputHTMLAttributes<HTMLInputElement>, 'name'>) {
  const { name, label, hint, error, optional, ...input } = props
  return (
    <Field name={name} label={label} hint={hint} error={error} optional={optional}>
      <div className={styles.control}>
        {Glyph && <Glyph size={18} aria-hidden="true" />}
        <input
          {...input}
          className={styles.input}
          id={name}
          name={name}
          aria-required={!optional}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy(props)}
        />
      </div>
    </Field>
  )
}

export type Option = { value: string; label: string }

export function SelectField({
  icon: Glyph,
  options,
  placeholder,
  ...props
}: Shared & { options: Option[]; placeholder?: string } & Omit<
    SelectHTMLAttributes<HTMLSelectElement>,
    'name'
  >) {
  const { name, label, hint, error, optional, ...select } = props
  return (
    <Field name={name} label={label} hint={hint} error={error} optional={optional}>
      <div className={styles.control}>
        {Glyph && <Glyph size={18} aria-hidden="true" />}
        <select
          {...select}
          className={styles.input}
          id={name}
          name={name}
          aria-required={!optional}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy(props)}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map(({ value, label: text }) => (
            <option key={value} value={value}>
              {text}
            </option>
          ))}
        </select>
      </div>
    </Field>
  )
}
