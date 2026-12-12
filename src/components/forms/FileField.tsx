'use client'

import { Paperclip } from 'lucide-react'
import type { ChangeEvent } from 'react'

import { maxUploadBytes } from '@/constants/essay'
import { FieldError } from './Field'
import styles from './FileField.module.css'

export const fileProblem = (file: File) => {
  if (!/\.(pdf|docx)$/i.test(file.name)) return 'Choose a PDF or a Word file (.docx)'
  if (file.size > maxUploadBytes) return 'Choose a file under 5 MB'
  return undefined
}

export function FileField({
  label,
  hint,
  fileName,
  error,
  onPick,
  onClear,
}: {
  label: string
  hint: string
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
            accept=".pdf,.docx"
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
