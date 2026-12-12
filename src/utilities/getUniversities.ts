import type { Country, University, UniversityDetail, UniversityPage } from '@/types/tools'

const REVALIDATE_SECONDS = 60 * 60

async function getFromServer<T>(path: string): Promise<T | null> {
  const response = await fetch(`${process.env.PMA_API_URL}/tools/universities${path}`, {
    next: { revalidate: REVALIDATE_SECONDS },
  })
  if (response.status === 404) return null
  if (!response.ok) throw new Error(`University list answered ${response.status} for ${path}`)
  return (await response.json()).data
}

export const getUniversity = (slug: string) =>
  getFromServer<UniversityDetail>(`/${encodeURIComponent(slug)}`)

export const getUniversityPage = (query: URLSearchParams) =>
  getFromServer<UniversityPage>(`?${query}`)

export const getCountries = async () =>
  (await getFromServer<{ countries: Country[] }>('/countries'))?.countries ?? []

const MAX_PER_REQUEST = '100'

export const isIndexed = ({ description, acceptance_rate }: University) =>
  description !== null || acceptance_rate !== null

export async function getIndexedUniversities() {
  const found: University[] = []
  let offset: string | null = null
  do {
    const page: UniversityPage | null = await getUniversityPage(
      new URLSearchParams({
        limit: MAX_PER_REQUEST,
        ...(offset && { offset_id: offset }),
      }),
    )
    found.push(...(page?.universities ?? []))
    offset = page?.next_offset_id ?? null
  } while (offset)
  return found.filter(isIndexed)
}
