import { BrandIcon } from '@/components/ui/BrandIcon'
import type { SiteSetting } from '@/payload-types'
import { whatsappUrl } from '@/utilities/contact'
import styles from './SocialLinks.module.css'

export function SocialLinks({ settings }: { settings: SiteSetting }) {
  const phone = settings.contact?.phone

  return (
    <ul className={styles.list}>
      {settings.socialLinks?.map(({ id, platform, url }) => (
        <li key={id}>
          <a
            data-brand={platform}
            href={url}
            aria-label={platform}
            target="_blank"
            rel="noopener noreferrer"
          >
            <BrandIcon name={platform} />
          </a>
        </li>
      ))}
      {phone && (
        <li>
          <a
            data-brand="WhatsApp"
            href={whatsappUrl(phone)}
            aria-label="WhatsApp"
            target="_blank"
            rel="noopener noreferrer"
          >
            <BrandIcon name="WhatsApp" />
          </a>
        </li>
      )}
    </ul>
  )
}
