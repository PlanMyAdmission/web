import Link from 'next/link'

import styles from './Pagination.module.css'

export function Pagination({
  path,
  query = {},
  page,
  totalPages,
}: {
  path: string
  query?: Record<string, string>
  page: number
  totalPages: number
}) {
  if (totalPages <= 1) return null

  const href = (target: number) => {
    const params = new URLSearchParams({ ...query, ...(target > 1 && { page: String(target) }) })
    return params.size ? `${path}?${params}` : path
  }

  return (
    <nav className={styles.nav} aria-label="Pages">
      {page > 1 && (
        <Link href={href(page - 1)} rel="prev">
          Previous
        </Link>
      )}
      <span>
        Page {page} of {totalPages}
      </span>
      {page < totalPages && (
        <Link href={href(page + 1)} rel="next">
          Next
        </Link>
      )}
    </nav>
  )
}
