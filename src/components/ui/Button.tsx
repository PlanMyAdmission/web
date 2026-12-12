import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import type { ButtonHTMLAttributes, ReactNode } from 'react'

import styles from './Button.module.css'

type Look = {
  variant?: 'primary' | 'outline' | 'secondary' | 'ghost'
  size?: 'small' | 'medium' | 'large'
  block?: boolean
  arrow?: boolean
  children: ReactNode
}

const classNames = ({ variant = 'primary', size = 'medium', block }: Omit<Look, 'children'>) =>
  [styles.button, styles[variant], size !== 'medium' && styles[size], block && styles.block]
    .filter(Boolean)
    .join(' ')

const isExternal = (href: string) => /^https?:/.test(href)

export function ButtonLink({ href, arrow, children, ...look }: Look & { href: string }) {
  const content = (
    <>
      {children}
      {arrow && <ArrowRight size={17} aria-hidden="true" />}
    </>
  )

  if (isExternal(href))
    return (
      <a className={classNames(look)} href={href} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    )

  return (
    <Link className={classNames(look)} href={href}>
      {content}
    </Link>
  )
}

export function Button({
  variant,
  size,
  block,
  arrow,
  busy,
  children,
  ...button
}: Look & { busy?: boolean } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>) {
  return (
    <button
      type="button"
      {...button}
      className={classNames({ variant, size, block })}
      disabled={busy || button.disabled}
      aria-busy={busy || undefined}
    >
      {busy && <span className={styles.spinner} aria-hidden="true" />}
      {children}
      {arrow && !busy && <ArrowRight size={17} aria-hidden="true" />}
    </button>
  )
}
