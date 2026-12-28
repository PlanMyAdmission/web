'use client'

import { ChevronDown } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useId, useRef, useState } from 'react'

import type { Header } from '@/payload-types'
import styles from './NavMenu.module.css'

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
  const menu = useRef<HTMLDivElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const panelId = useId()

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      toggle.current?.focus()
    }
    const onOutside = (event: Event) => {
      if (!menu.current?.contains(event.target as Node)) setOpen(false)
    }
    addEventListener('keydown', onKey)
    addEventListener('pointerdown', onOutside)
    addEventListener('focusin', onOutside)
    return () => {
      removeEventListener('keydown', onKey)
      removeEventListener('pointerdown', onOutside)
      removeEventListener('focusin', onOutside)
    }
  }, [open])

  return (
    <div className={styles.menu} ref={menu}>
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
              onClick={() => setOpen(false)}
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
