import type { LegalSection } from '@/components/legal/LegalPage'
import styles from '@/components/legal/LegalPage.module.css'
import { visibleCategories } from '@/consent/categories'
import { CookieSettingsButton } from '@/consent/CookieSettingsButton'

export const cookies: LegalSection = {
  heading: 'Cookies and Tracking',
  blocks: [
    {
      text: 'Cookies are small files a website stores in your browser. These are the ones we use, and nothing is sent to an analytics provider until you allow it:',
    },
    {
      body: (
        <ul>
          {visibleCategories.map(({ id, title, required, description, vendors }) => (
            <li key={id}>
              <strong>
                {title}, {required ? 'always on' : 'only if you allow them'}:
              </strong>{' '}
              {description} Set by {vendors.map(({ name }) => name).join(' and ')}.
            </li>
          ))}
        </ul>
      ),
    },
    {
      text: 'Microsoft Clarity records how pages are used, such as clicks and scrolling. We hide the forms, your AI results and the chat from those recordings.',
    },
    {
      text: 'We keep a record of your choice without your name, IP address or device details. Analytics cookies stay in your browser for up to two years.',
    },
    {
      body: (
        <p>
          You can change or withdraw your choice at any time, and withdrawing removes our analytics
          cookies from your browser. <CookieSettingsButton className={styles.cookies} />
        </p>
      ),
    },
  ],
}
