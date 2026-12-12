import Image from 'next/image'

import { Monogram } from '@/components/ui/Monogram'
import type { University } from '@/types/tools'
import styles from './UniversityPhoto.module.css'

export function UniversityPhoto({
  university: { name, photo_url, photo_credit },
  sizes,
  priority,
}: {
  university: Pick<University, 'name' | 'photo_url' | 'photo_credit'>
  sizes: string
  priority?: boolean
}) {
  if (!photo_url)
    return (
      <div className={styles.plain}>
        <Monogram name={name} />
      </div>
    )

  return (
    <div className={styles.photo}>
      <Image src={photo_url} alt={`${name} campus`} fill sizes={sizes} priority={priority} />
      {photo_credit && <span className={styles.credit}>{photo_credit}</span>}
    </div>
  )
}
