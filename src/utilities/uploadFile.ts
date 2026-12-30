import { getBackend, postBackend, type BackendResult } from '@/utilities/backend'

type PartUrl = { partNumber: number; url: string }

type CompletedPart = { PartNumber: number; ETag: string }

const mimeTypes: Record<string, string> = {
  pdf: 'application/pdf',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  mp3: 'audio/mpeg',
  m4a: 'audio/mp4',
  wav: 'audio/wav',
  webm: 'video/webm',
  mp4: 'video/mp4',
  mov: 'video/quicktime',
}

const uploadFailed = {
  error: {
    code: 'UPLOAD_FAILED',
    message: 'Your file did not upload. Check your connection and try again.',
  },
}

async function uploadParts(file: File, urls: PartUrl[]) {
  const chunk = Math.ceil(file.size / urls.length)
  const done: CompletedPart[] = []

  for (const { partNumber, url } of urls) {
    const start = (partNumber - 1) * chunk
    const response = await fetch(url, { method: 'PUT', body: file.slice(start, start + chunk) })
    const etag = response.headers.get('etag')
    if (!response.ok || !etag) throw new Error(`Part ${partNumber} failed to upload`)
    done.push({ PartNumber: partNumber, ETag: etag })
  }

  return done
}

export async function uploadFile(file: File): Promise<BackendResult<{ file_id: string }>> {
  const started = await postBackend<{ file_id: string }>('storage/file/initiate', {
    filename: file.name,
    size: file.size,
    mime_type: mimeTypes[file.name.split('.').pop()?.toLowerCase() ?? ''],
  })
  if (started.error) return started

  const base = `storage/file/${started.data.file_id}`
  const urls = await getBackend<PartUrl[]>(`${base}/parts`)
  if (urls.error) return urls

  try {
    const parts = await uploadParts(file, urls.data)
    const completed = await postBackend(`${base}/complete`, { parts })
    return completed.error ? { error: completed.error } : started
  } catch {
    return uploadFailed
  }
}
