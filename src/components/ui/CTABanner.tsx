import { ButtonLink } from './Button'
import styles from './CTABanner.module.css'

export function CTABanner({
  heading,
  subcopy,
  buttons,
}: {
  heading: string
  subcopy?: string | null
  buttons: { id?: string | null; label: string; url: string }[]
}) {
  return (
    <section className={styles.section}>
      <div className={styles.panel}>
        <div>
          <h2>{heading}</h2>
          {subcopy && <p>{subcopy}</p>}
        </div>
        <div className={styles.actions}>
          {buttons.map(({ label, url }, index) => (
            <ButtonLink key={url} href={url} variant={index === 0 ? 'primary' : 'secondary'}>
              {label}
            </ButtonLink>
          ))}
        </div>
      </div>
    </section>
  )
}
