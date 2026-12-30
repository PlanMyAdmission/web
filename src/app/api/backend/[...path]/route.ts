import { cookies } from 'next/headers'
import type { NextRequest } from 'next/server'

import { callServer } from '@/utilities/callServer'

const VISITOR_COOKIE = 'pma_visitor'
const VISITOR_MAX_AGE = 60 * 60 * 24 * 90
const MAX_BODY_BYTES = 100 * 1024

const uuid = '[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}'

const allowed: Record<string, RegExp> = {
  GET: new RegExp(
    `^tools/(runs(/${uuid})?|universities(/[a-z0-9-]+)?)$|^storage/file/${uuid}/parts$`,
  ),
  POST: new RegExp(
    `^(lead|tools/(essay|resume|interview|match|runs/${uuid}/unlock)|storage/file/(initiate|${uuid}/complete))$`,
  ),
}

const refuse = (code: string, message: string, status: number) =>
  Response.json({ error: { code, message } }, { status, headers: { 'Cache-Control': 'no-store' } })

const isSameOrigin = (request: NextRequest) => {
  const origin = request.headers.get('origin')
  return (
    Boolean(origin) &&
    URL.canParse(origin!) &&
    new URL(origin!).host === request.headers.get('host')
  )
}

async function visitorId() {
  const jar = await cookies()
  const id = jar.get(VISITOR_COOKIE)?.value ?? crypto.randomUUID()
  jar.set(VISITOR_COOKIE, id, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/api/backend',
    maxAge: VISITOR_MAX_AGE,
  })
  return id
}

async function forward(request: NextRequest, { params }: { params: Promise<{ path: string[] }> }) {
  const path = (await params).path.join('/')

  if (!allowed[request.method]?.test(path)) return refuse('NOT_FOUND', 'Not found', 404)
  if (request.method === 'POST' && !isSameOrigin(request))
    return refuse('FORBIDDEN', 'Not allowed', 403)
  if (Number(request.headers.get('content-length') ?? 0) > MAX_BODY_BYTES)
    return refuse('TOO_LARGE', 'That is too long to send', 413)

  return callServer({
    path: `${path}${request.nextUrl.search}`,
    method: request.method,
    body: request.method === 'POST' ? await request.arrayBuffer() : undefined,
    headers: {
      'x-visitor-id': await visitorId(),
      'content-type': 'application/json',
      'user-agent': request.headers.get('user-agent') ?? '',
      'x-forwarded-for': request.headers.get('x-forwarded-for')?.split(',').at(-1)?.trim() ?? '',
    },
  })
}

export { forward as GET, forward as POST }
