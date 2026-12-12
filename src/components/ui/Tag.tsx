import type { ReactNode } from 'react'

import styles from './Tag.module.css'

export function Tag({
  tone,
  children,
}: {
  tone?: 'coral' | 'ok' | 'warn' | 'ai'
  children: ReactNode
}) {
  return <span className={tone ? `${styles.tag} ${styles[tone]}` : styles.tag}>{children}</span>
}
