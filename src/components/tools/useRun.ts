'use client'

import { useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'

import { getBackend, type BackendError } from '@/utilities/backend'

export function useRun<Run>(id: string) {
  const key = useSearchParams().get('key')
  const [run, setRun] = useState<Run | null>(null)
  const [error, setError] = useState<BackendError | null>(null)

  useEffect(() => {
    let current = true
    const query = key ? `?${new URLSearchParams({ key })}` : ''
    getBackend<Run>(`tools/runs/${id}${query}`).then((result) => {
      if (!current) return
      if (result.error) setError(result.error)
      else setRun(result.data)
    })
    return () => {
      current = false
    }
  }, [id, key])

  return { run, setRun, error }
}
