import { brandPaths } from './brandPaths'

export function BrandIcon({ name, size = 20 }: { name: keyof typeof brandPaths; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={brandPaths[name]} />
    </svg>
  )
}
