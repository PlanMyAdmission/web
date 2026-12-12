'use client'

import { Phone } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

import { ButtonLink } from '@/components/ui/Button'
import type { Header as HeaderType } from '@/payload-types'
import { Brand } from './Brand'
import styles from './Header.module.css'

export function Header({ header }: { header: HeaderType }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      toggle.current?.focus()
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [open])

  const close = () => setOpen(false)
  const isCurrent = (url: string) => pathname === url || pathname.startsWith(`${url}/`)

  const links = (header.navItems ?? []).map(({ id, label, url }) => (
    <Link key={id} href={url} aria-current={isCurrent(url) ? 'page' : undefined} onClick={close}>
      {label}
    </Link>
  ))

  return (
    <header className={styles.header}>
      <div className={styles.bar}>
        <Brand onClick={close} />
        <nav className={styles.nav} aria-label="Main">
          {links}
        </nav>
        {header.cta?.label && header.cta.url && (
          <Link className={styles.cta} href={header.cta.url}>
            <Phone size={16} aria-hidden="true" />
            {header.cta.label}
          </Link>
        )}
        <button
          ref={toggle}
          className={styles.toggle}
          type="button"
          aria-controls="mobile-menu"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
      <nav className={styles.menu} id="mobile-menu" aria-label="Main" hidden={!open}>
        {links}
        {header.cta?.label && header.cta.url && (
          <div className={styles.menuCta} onClick={close}>
            <ButtonLink href={header.cta.url} block>
              {header.cta.label}
            </ButtonLink>
          </div>
        )}
      </nav>
    </header>
  )
}
