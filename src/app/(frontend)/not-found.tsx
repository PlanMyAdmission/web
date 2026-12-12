import { ButtonLink } from '@/components/ui/Button'
import styles from './not-found.module.css'

export default function NotFound() {
  return (
    <section className={styles.nf}>
      <div>
        <p className={styles.code}>404</p>
        <h1>Page not found</h1>
        <p className={styles.sub}>The page you are looking for does not exist or has moved.</p>
        <nav className={styles.links} aria-label="Helpful links">
          <ButtonLink href="/">Go to the home page</ButtonLink>
          <ButtonLink href="/universities" variant="secondary">
            Explore universities
          </ButtonLink>
        </nav>
      </div>
    </section>
  )
}
