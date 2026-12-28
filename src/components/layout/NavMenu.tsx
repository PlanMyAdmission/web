'use client'

import { ChevronDown } from 'lucide-react'
import Link from 'next/link'
import { useCallback, useId, useState } from 'react'

import type { Header } from '@/payload-types'
import styles from './NavMenu.module.css'
import { useDismiss } from './useDismiss'

type NavItem = NonNullable<Header['navItems']>[number]

export function NavMenu({
  label,
  links,
  isCurrent,
}: {
  label: string
  links: NonNullable<NavItem['links']>
  isCurrent: (url: string) => boolean
}) {
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])
  const { container, toggle } = useDismiss<HTMLDivElement>(open, close)
  const panelId = useId()

  return (
    <div className={styles.menu} ref={container}>
      <button
        ref={toggle}
        className={styles.toggle}
        type="button"
        aria-controls={panelId}
        aria-expanded={open}
        data-current={links.some(({ url }) => isCurrent(url)) || undefined}
        onClick={() => setOpen(!open)}
      >
        {label}
        <ChevronDown size={16} aria-hidden="true" />
      </button>
      <ul className={styles.panel} id={panelId} hidden={!open}>
        {links.map(({ id, label, url, description }) => (
          <li key={id}>
            <Link
              className={styles.link}
              href={url}
              aria-current={isCurrent(url) ? 'page' : undefined}
              onClick={close}
            >
              <strong>{label}</strong>
              {description}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
