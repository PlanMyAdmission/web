'use client'

import { BookOpen, Landmark } from 'lucide-react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useState, type FormEvent } from 'react'

import { text } from '@/components/forms/contact'
import { FieldError, TextField } from '@/components/forms/Field'
import { FileField, fileProblem } from '@/components/forms/FileField'
import formStyles from '@/components/forms/forms.module.css'
import { OptionTiles } from '@/components/forms/OptionTiles'
import { Button } from '@/components/ui/Button'
import { trackEvent } from '@/consent/tagManager'
import { reviewTools, uploadKinds, type ReviewTool } from '@/constants/essay'
import type { EssayInput, EssayRun } from '@/types/tools'
import { getBackend, postBackend } from '@/utilities/backend'
import { uploadFile } from '@/utilities/uploadFile'
import styles from './ToolForm.module.css'

const countWords = (value: string) => value.split(/\s+/).filter(Boolean).length

export function EssayForm({ tool }: { tool: ReviewTool }) {
  const { endpoint, path, types, upload, pasteLabel, busyLabel } = reviewTools[tool]
  const router = useRouter()
  const editing = useSearchParams().get('edit')
  const [start, setStart] = useState<EssayInput | null>(null)
  const [draft, setDraft] = useState('')
  const [file, setFile] = useState<File | null>(null)
  const [error, setError] = useState<{ draft?: string; file?: string; form?: string }>({})
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (!editing) return
    getBackend<EssayRun>(`tools/runs/${editing}`).then(({ data }) => {
      if (!data?.input) return
      setStart(data.input)
      setDraft(data.input.text)
    })
  }, [editing])

  const pickFile = (picked: File) => {
    const problem = fileProblem(picked, upload)
    setError(problem ? { file: problem } : {})
    setFile(problem ? null : picked)
  }

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const type = types.find(({ value }) => value === form.get('document_type'))
    const minimum = type?.minWords ?? 0

    if (!file && countWords(draft) < minimum)
      return setError({
        draft: `Paste at least ${minimum} words so the review has enough to work with`,
      })

    setError({})
    setBusy(true)
    const upload = file && (await uploadFile(file))
    if (upload?.error) {
      setBusy(false)
      return setError({ file: upload.error.message })
    }

    const { data, error: refused } = await postBackend<EssayRun>(endpoint, {
      document_type: type?.value,
      university: text(form, 'university') || undefined,
      programme: text(form, 'programme') || undefined,
      ...(upload ? { file_id: upload.data.file_id } : { text: draft }),
    })
    if (refused) {
      setBusy(false)
      return setError({ form: refused.message })
    }
    trackEvent('use_ai_tool', { tool })
    router.push(`${path}/${data.id}`)
  }

  return (
    <form
      className={styles.form}
      onSubmit={submit}
      key={start ? editing : 'new'}
      data-clarity-mask="true"
      noValidate
    >
      <div>
        <h2>Review a document</h2>
        <p>Free, and usually ready in under 30 seconds.</p>
      </div>
      <OptionTiles
        name="document_type"
        legend="What would you like reviewed?"
        options={types}
        defaultValue={start?.document_type ?? types[0].value}
      />
      <div className={formStyles.row}>
        <TextField
          name="university"
          label="Target university"
          icon={Landmark}
          placeholder="e.g. University of Toronto"
          defaultValue={start?.university}
          maxLength={120}
          optional
        />
        <TextField
          name="programme"
          label="Target programme"
          icon={BookOpen}
          placeholder="e.g. MSc Data Science"
          defaultValue={start?.programme}
          maxLength={120}
          optional
        />
      </div>
      {!file && (
        <div className={formStyles.field}>
          <div className={styles.between}>
            <label className={formStyles.label} htmlFor="draft">
              {pasteLabel}
            </label>
            <span className={formStyles.hint}>{countWords(draft)} words</span>
          </div>
          <textarea
            className={`${formStyles.input} ${styles.draft}`}
            id="draft"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            aria-invalid={Boolean(error.draft)}
            aria-describedby={error.draft ? 'draft-error' : undefined}
          />
          <FieldError name="draft" error={error.draft} />
        </div>
      )}
      <FileField
        label={uploadKinds[upload].label}
        hint={uploadKinds[upload].hint}
        kind={upload}
        fileName={file?.name}
        error={error.file}
        onPick={pickFile}
        onClear={() => setFile(null)}
      />
      {error.form && (
        <p className={formStyles.alert} role="alert">
          {error.form}
        </p>
      )}
      <Button type="submit" size="large" busy={busy} block arrow>
        {busy ? busyLabel : 'Review my document'}
      </Button>
      <p className={formStyles.hint}>
        Your document is read by AI and kept for 90 days so you can come back to it. A counsellor
        can see it if you ask us for help.
      </p>
    </form>
  )
}
