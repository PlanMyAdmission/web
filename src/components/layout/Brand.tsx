import Image from 'next/image'
import Link from 'next/link'

import styles from './Brand.module.css'

export function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link className={styles.brand} href="/" aria-label="Plan My Admission home" onClick={onClick}>
      <Image src="/mark.svg" alt="" width={34} height={37} unoptimized priority />
      <span>
        <b>Plan my</b>
        Admission
      </span>
    </Link>
  )
}
