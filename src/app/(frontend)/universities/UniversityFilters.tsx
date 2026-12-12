import { Search } from 'lucide-react'
import Link from 'next/link'

import { Button } from '@/components/ui/Button'
import type { Country } from '@/types/tools'
import styles from './styles.module.css'

const tuitionLimits = [15000, 25000, 35000, 50000]

export function UniversityFilters({
  filters,
  countries,
}: {
  filters: { q?: string; country?: string; max_tuition_usd?: string }
  countries: Country[]
}) {
  return (
    <form className={styles.filters} action="/universities" role="search">
      <label className={styles.search}>
        <span>University or city</span>
        <span className={styles.searchBox}>
          <Search size={18} aria-hidden="true" />
          <input type="search" name="q" defaultValue={filters.q} placeholder="e.g. Manchester" />
        </span>
      </label>
      <label>
        <span>Country</span>
        <select name="country" defaultValue={filters.country ?? ''}>
          <option value="">All countries</option>
          {countries.map(({ name, universities }) => (
            <option key={name} value={name}>
              {name} ({universities})
            </option>
          ))}
        </select>
      </label>
      <label>
        <span>Undergraduate tuition (US only)</span>
        <select name="max_tuition_usd" defaultValue={filters.max_tuition_usd ?? ''}>
          <option value="">Any</option>
          {tuitionLimits.map((limit) => (
            <option key={limit} value={limit}>
              Up to ${limit.toLocaleString('en-US')} a year
            </option>
          ))}
        </select>
      </label>
      <Button type="submit">Search</Button>
      {Object.keys(filters).length > 0 && <Link href="/universities">Clear all</Link>}
    </form>
  )
}
