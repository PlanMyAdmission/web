'use client'

import { Phone } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

import { studentPortal } from '@/constants/studentPortal'
import type { Header as HeaderType } from '@/payload-types'
import { Brand } from './Brand'
import styles from './Header.module.css'
import { NavMenu } from './NavMenu'

type MenuLink = Pick<NonNullable<HeaderType['navItems']>[number], 'id' | 'label' | 'url'>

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

  const navItems = header.navItems ?? []
  const menuLinks = navItems.flatMap<MenuLink>((item) => (item.links?.length ? item.links : [item]))

  const navLink = ({ id, label, url }: MenuLink) =>
    url && (
      <Link key={id} href={url} aria-current={isCurrent(url) ? 'page' : undefined} onClick={close}>
        {label}
      </Link>
    )

  return (
    <header className={styles.header}>
      <div className={styles.bar}>
        <Brand onClick={close} />
        <nav className={styles.nav} aria-label="Main">
          {navItems.map((item) =>
            item.links?.length ? (
              <NavMenu key={item.id} label={item.label} links={item.links} isCurrent={isCurrent} />
            ) : (
              navLink(item)
            ),
          )}
        </nav>
        <div className={styles.account}>
          <a className={styles.logIn} href={studentPortal.logIn}>
            Log in
          </a>
          <a className={styles.signUp} href={studentPortal.signUp}>
            Sign up
          </a>
        </div>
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
        {menuLinks.map(navLink)}
        <div className={styles.menuAccount}>
          <a className={styles.menuLogIn} href={studentPortal.logIn}>
            Log in
          </a>
          <a className={styles.signUp} href={studentPortal.signUp}>
            Sign up
          </a>
        </div>
        {header.cta?.label && header.cta.url && (
          <Link className={styles.contact} href={header.cta.url} onClick={close}>
            <Phone size={16} aria-hidden="true" />
            {header.cta.label}
          </Link>
        )}
      </nav>
    </header>
  )
}
