export type BackendError = { code: string; message: string }

export type BackendResult<T> = { data: T; error?: never } | { data?: never; error: BackendError }

const unreachable: BackendError = {
  code: 'UNREACHABLE',
  message: 'We could not reach our server. Check your connection and try again.',
}

async function request<T>(path: string, init?: RequestInit): Promise<BackendResult<T>> {
  try {
    const response = await fetch(`/api/backend/${path}`, init)
    const body = await response.json()
    return response.ok ? { data: body.data } : { error: body.error ?? unreachable }
  } catch {
    return { error: unreachable }
  }
}

export const getBackend = <T>(path: string) => request<T>(path)

export const postBackend = <T>(path: string, body: object) =>
  request<T>(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
