import { Phone } from 'lucide-react'
import Link from 'next/link'

import { PayloadImage } from '@/components/PayloadImage'
import { ButtonLink } from '@/components/ui/Button'
import type { HeroBlock } from '@/payload-types'
import styles from './styles.module.css'

export function HeroComponent({ heading, highlight, subcopy, buttons, contact, image }: HeroBlock) {
  return (
    <section className={styles.hero}>
      <div className={styles.photo}>
        <PayloadImage media={image} sizes="100vw" priority />
      </div>
      <div className={styles.wrap}>
        <div className={styles.copy}>
          <h1>
            {heading} {highlight && <span>{highlight}</span>}
          </h1>
          {subcopy && <p>{subcopy}</p>}
          <div className={styles.actions}>
            {buttons?.map(({ id, label, url }, index) => (
              <ButtonLink
                key={id}
                href={url}
                variant={index === 0 ? 'primary' : 'ghost'}
                arrow={index === 0}
              >
                {label}
              </ButtonLink>
            ))}
          </div>
          {contact?.label && contact.url && (
            <Link className={styles.contact} href={contact.url}>
              <Phone size={16} aria-hidden="true" />
              {contact.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
