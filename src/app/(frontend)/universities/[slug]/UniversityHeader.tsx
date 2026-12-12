import { ExternalLink, MapPin } from 'lucide-react'
import Link from 'next/link'

import { ButtonLink } from '@/components/ui/Button'
import { UniversityPhoto } from '@/components/UniversityPhoto'
import type { University } from '@/types/tools'
import { placeOf } from '@/utilities/formatters'
import { describeUniversity } from './describeUniversity'
import styles from './styles.module.css'

export function UniversityHeader({ university }: { university: University }) {
  const { name, country, kind, founded, website, description } = university
  const tags = [
    kind === 'public' && 'Public university',
    kind === 'private' && 'Private university',
    founded !== null && `Founded in ${founded}`,
  ].filter((tag) => tag !== false)

  return (
    <header className={styles.header}>
      <div className={styles.intro}>
        <nav className={styles.crumbs} aria-label="Breadcrumb">
          <Link href="/universities">Universities</Link>
          <span aria-hidden="true">/</span>
          <Link href={`/universities?${new URLSearchParams({ country })}`}>{country}</Link>
        </nav>
        <h1>{name}</h1>
        <p className={styles.place}>
          <MapPin size={17} aria-hidden="true" />
          {placeOf(university)}
        </p>
        {tags.length > 0 && (
          <ul className={styles.tags}>
            {tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        )}
        <p className={styles.description}>{description ?? describeUniversity(university)}</p>
        <div className={styles.actions}>
          <ButtonLink href="/tools/university-match" arrow>
            See if it fits my profile
          </ButtonLink>
          {website && (
            <ButtonLink href={website} variant="secondary">
              Official website
              <ExternalLink size={16} aria-hidden="true" />
            </ButtonLink>
          )}
        </div>
      </div>
      <div className={styles.photo}>
        <UniversityPhoto university={university} sizes="(max-width: 980px) 100vw, 600px" priority />
      </div>
    </header>
  )
}
