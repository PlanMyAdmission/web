import { visibleCategories } from './categories'
import type { StoredConsent } from './consentCookie'
import styles from './ConsentCard.module.css'

export function ConsentChoices({
  consent,
  globalPrivacyControl,
  focusFirstChoice,
}: {
  consent: StoredConsent | null
  globalPrivacyControl: boolean
  focusFirstChoice: boolean
}) {
  const firstChoice = visibleCategories.find((category) => !category.required)?.id

  return (
    <ul className={styles.categories}>
      {visibleCategories.map((category) => {
        const blockedByBrowser = category.id === 'marketing' && globalPrivacyControl
        const checked =
          category.id === 'necessary' || (!blockedByBrowser && Boolean(consent?.[category.id]))
        return (
          <li key={category.id} className={styles.category}>
            <label className={styles.categoryLabel} htmlFor={`consent-${category.id}`}>
              {category.title}
            </label>
            <span className={styles.categoryText}>
              {blockedByBrowser
                ? 'Off, because your browser sends a Global Privacy Control signal.'
                : category.description}
            </span>
            <input
              id={`consent-${category.id}`}
              type="checkbox"
              role="switch"
              className={styles.switch}
              name={category.id}
              defaultChecked={checked}
              disabled={category.required || blockedByBrowser}
              autoFocus={focusFirstChoice && category.id === firstChoice}
            />
          </li>
        )
      })}
    </ul>
  )
}
