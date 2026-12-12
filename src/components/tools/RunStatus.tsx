import { ButtonLink } from '@/components/ui/Button'
import styles from './RunStatus.module.css'

export function RunLoading({ label }: { label: string }) {
  return (
    <div className={styles.status} role="status">
      <span className={styles.spinner} aria-hidden="true" />
      {label}
    </div>
  )
}

export function RunMissing({ message, href }: { message: string; href: string }) {
  return (
    <div className={styles.status}>
      <h1>We could not open this result</h1>
      <p>
        {message}. Results open only in the browser that made them, or from the link in your email,
        and are deleted after 90 days.
      </p>
      <ButtonLink href={href}>Start a new one</ButtonLink>
    </div>
  )
}
