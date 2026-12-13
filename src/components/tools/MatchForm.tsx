'use client'

import { BookOpen, CalendarDays, Globe } from 'lucide-react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useState, type FormEvent } from 'react'

import { focusFirstError } from '@/components/forms/contact'
import { Field, FieldError, SelectField, TextField } from '@/components/forms/Field'
import { FileField, fileProblem } from '@/components/forms/FileField'
import formStyles from '@/components/forms/forms.module.css'
import { OptionTiles } from '@/components/forms/OptionTiles'
import { Button } from '@/components/ui/Button'
import { trackEvent } from '@/consent/tagManager'
import { destinations, undecided } from '@/constants/enquiry'
import { budgets, matchLevels } from '@/constants/match'
import type { MatchInput, MatchRun } from '@/types/tools'
import { getBackend, postBackend } from '@/utilities/backend'
import { uploadFile } from '@/utilities/uploadFile'
import { EnglishField, MarksField } from './ScoreFields'
import { readProfile, type ProfileErrors } from './readProfile'
import styles from './ToolForm.module.css'

const toOptions = (values: readonly string[]) => values.map((value) => ({ value, label: value }))

export function MatchForm({ intakes }: { intakes: string[] }) {
  const router = useRouter()
  const editing = useSearchParams().get('edit')
  const [start, setStart] = useState<MatchInput | null>(null)
  const [file, setFile] = useState<File | null>(null)
  const [errors, setErrors] = useState<ProfileErrors>({})
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (!editing) return
    getBackend<MatchRun>(`tools/runs/${editing}`).then(({ data }) => {
      if (data?.input) setStart(data.input)
    })
  }, [editing])

  const pickFile = (picked: File) => {
    const problem = fileProblem(picked)
    setErrors(problem ? { file: problem } : {})
    setFile(problem ? null : picked)
  }

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const element = event.currentTarget
    const { errors: found, body } = readProfile(new FormData(element))
    setErrors(found)
    if (Object.keys(found).length) return focusFirstError(element, found)

    setBusy(true)
    const upload = file && (await uploadFile(file))
    if (upload?.error) {
      setBusy(false)
      return setErrors({ file: upload.error.message })
    }

    const { data, error } = await postBackend<MatchRun>('tools/match', {
      ...body,
      file_id: upload?.data.file_id,
    })
    if (error) {
      setBusy(false)
      return setErrors({ form: error.message })
    }
    trackEvent('use_ai_tool', { tool: 'university_match' })
    router.push(`/tools/university-match/${data.id}`)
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
        <h2>Tell us what you&apos;re looking for</h2>
        <p>Takes less than two minutes. Your marks and budget decide the list.</p>
      </div>
      <OptionTiles
        name="level"
        legend="What do you want to study?"
        options={matchLevels}
        defaultValue={start?.level ?? 'postgraduate'}
      />
      <TextField
        name="field"
        label="Field of interest"
        icon={BookOpen}
        placeholder="e.g. Computer Science, Business, Data Science"
        defaultValue={start?.field}
        maxLength={120}
        error={errors.field}
      />
      <div className={formStyles.row}>
        <SelectField
          name="country"
          label="Preferred country"
          icon={Globe}
          placeholder="Select a country"
          options={toOptions(destinations)}
          defaultValue={start?.countries[0]}
          error={errors.country}
        />
        <SelectField
          name="second_country"
          label="Second country"
          icon={Globe}
          placeholder="None"
          options={toOptions(destinations)}
          defaultValue={start?.countries[1]}
          error={errors.second_country}
          optional
        />
        <SelectField
          name="intake"
          label="Target intake"
          icon={CalendarDays}
          placeholder="Select intake"
          options={toOptions([...intakes, undecided])}
          defaultValue={start?.intake}
          error={errors.intake}
        />
      </div>
      <div className={formStyles.row}>
        <MarksField start={start} error={errors.marks} />
        <EnglishField start={start} error={errors.english_score} />
        <SelectField
          name="budget"
          label="Budget per year"
          hint="Tuition plus living costs"
          options={[...budgets]}
          defaultValue={start?.budget ?? '20_to_35'}
        />
      </div>
      <Field name="about" label="Anything else we should know?" optional>
        <textarea
          className={formStyles.input}
          id="about"
          name="about"
          maxLength={500}
          defaultValue={start?.about}
          placeholder="Work experience, projects, backlogs, or the career you want"
        />
      </Field>
      <FileField
        label="Add your CV"
        hint="Optional. PDF or .docx, up to 5 MB. Read by AI and kept for 90 days. A counsellor can see it if you ask us for help."
        fileName={file?.name}
        error={errors.file}
        onPick={pickFile}
        onClear={() => setFile(null)}
      />
      <FieldError name="form" error={errors.form} />
      <Button type="submit" size="large" busy={busy} block arrow>
        {busy ? 'Matching your profile, about 20 seconds' : 'Find my matches'}
      </Button>
    </form>
  )
}
