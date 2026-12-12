import { ImageResponse } from 'next/og'

import { dollars, percent } from '@/utilities/formatters'
import { getUniversity } from '@/utilities/getUniversities'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = 'University profile on Plan My Admission'

export default async function OpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const university = await getUniversity((await params).slug)
  if (!university) return new Response('Not found', { status: 404 })

  const { name, city, country, acceptance_rate, undergraduate_tuition_usd } = university
  const facts = [
    acceptance_rate !== null && `Admits ${percent(acceptance_rate)}`,
    undergraduate_tuition_usd !== null && `${dollars(undergraduate_tuition_usd)} a year`,
  ].filter(Boolean)

  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        width: '100%',
        height: '100%',
        padding: 72,
        background: '#12355b',
        color: '#ffffff',
      }}
    >
      <div style={{ display: 'flex', fontSize: 30, color: '#ffb3a8' }}>Plan My Admission</div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', fontSize: 72, lineHeight: 1.1 }}>{name}</div>
        <div style={{ display: 'flex', marginTop: 20, fontSize: 34, color: '#dce6f2' }}>
          {[city, country].filter(Boolean).join(', ')}
        </div>
      </div>
      <div style={{ display: 'flex', fontSize: 34 }}>{facts.join('   ·   ') || country}</div>
    </div>,
    size,
  )
}
