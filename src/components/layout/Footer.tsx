import Link from 'next/link'

import { CookieSettingsButton } from '@/consent/CookieSettingsButton'
import type { Footer as FooterType, SiteSetting } from '@/payload-types'
import styles from './Footer.module.css'
import { SocialLinks } from './SocialLinks'

export function Footer({ footer, settings }: { footer: FooterType; settings: SiteSetting }) {
  return (
    <footer className={styles.footer}>
      <div className={styles.wrap}>
        <div className={styles.columns}>
          <div>
            <p className={styles.wordmark}>
              Plan My <span>Admission</span>
            </p>
            {footer.tagline && <p className={styles.tagline}>{footer.tagline}</p>}
            <SocialLinks settings={settings} />
          </div>
          {footer.columns?.map((column) => (
            <nav key={column.id} aria-label={column.label}>
              <p className={styles.label}>{column.label}</p>
              <ul className={styles.links}>
                {column.links?.map(({ id, label, url, newTab }) => (
                  <li key={id}>
                    <Link
                      href={url}
                      target={newTab ? '_blank' : undefined}
                      rel={newTab ? 'noopener noreferrer' : undefined}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className={styles.copyright}>
          © {new Date().getFullYear()} {settings.contact?.legalName || settings.siteName}. All
          rights reserved. <CookieSettingsButton className={styles.cookies} />
        </p>
      </div>
    </footer>
  )
}
