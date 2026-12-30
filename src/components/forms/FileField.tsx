'use client'

import { Paperclip } from 'lucide-react'
import type { ChangeEvent } from 'react'

import { uploadKinds, type UploadKind } from '@/constants/essay'
import { FieldError } from './Field'
import styles from './FileField.module.css'

const extensionOf = (file: File) => file.name.split('.').pop()?.toLowerCase() ?? ''

export const fileProblem = (file: File, kind: UploadKind = 'document') => {
  const { extensions, maxBytes, wrongType, tooBig } = uploadKinds[kind]
  if (!extensions.some((extension) => extension === extensionOf(file))) return wrongType
  if (file.size > maxBytes) return tooBig
  return undefined
}

export function FileField({
  label,
  hint,
  kind = 'document',
  fileName,
  error,
  onPick,
  onClear,
}: {
  label: string
  hint: string
  kind?: UploadKind
  fileName?: string
  error?: string
  onPick: (file: File) => void
  onClear: () => void
}) {
  const pick = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (file) onPick(file)
  }

  return (
    <div className={styles.file}>
      {fileName ? (
        <p className={styles.chosen}>
          <Paperclip size={16} aria-hidden="true" />
          <span>{fileName}</span>
          <button type="button" onClick={onClear}>
            Remove
          </button>
        </p>
      ) : (
        <label className={styles.picker}>
          <input
            type="file"
            accept={uploadKinds[kind].extensions.map((extension) => `.${extension}`).join(',')}
            onChange={pick}
            aria-describedby={error ? 'file-error' : undefined}
          />
          <Paperclip size={16} aria-hidden="true" />
          {label}
        </label>
      )}
      <span className={styles.hint}>{hint}</span>
      <FieldError name="file" error={error} />
    </div>
  )
}
