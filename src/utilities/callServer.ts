import { captureException } from '@sentry/nextjs'

const TIMEOUT_MS = 70_000

type ServerCall = {
  path: string
  method: string
  headers: Record<string, string>
  body?: ArrayBuffer
}

export async function callServer({ path, method, headers, body }: ServerCall): Promise<Response> {
  try {
    const response = await fetch(`${process.env.PMA_API_URL}/${path}`, {
      method,
      headers: Object.fromEntries(Object.entries(headers).filter(([, value]) => value)),
      body,
      cache: 'no-store',
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })

    return new Response(response.body, {
      status: response.status,
      headers: {
        'Content-Type': response.headers.get('content-type') ?? 'application/json',
        'Cache-Control': 'no-store',
      },
    })
  } catch (error) {
    captureException(error)
    return Response.json(
      { error: { code: 'SERVER_UNAVAILABLE', message: 'Something went wrong. Please try again.' } },
      { status: 502, headers: { 'Cache-Control': 'no-store' } },
    )
  }
}
