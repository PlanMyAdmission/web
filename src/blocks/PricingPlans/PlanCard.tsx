import { CircleCheck } from 'lucide-react'

import { ButtonLink } from '@/components/ui/Button'
import type { PricingPlansBlock } from '@/payload-types'
import styles from './styles.module.css'

export function PlanCard({ plan }: { plan: PricingPlansBlock['plans'][number] }) {
  return (
    <article className={plan.highlighted ? `${styles.plan} ${styles.highlighted}` : styles.plan}>
      {plan.highlighted && <span className={styles.badge}>Most popular</span>}
      <h2>{plan.name}</h2>
      <p className={styles.description}>{plan.description}</p>
      <p className={styles.price}>
        <b>₹{plan.price.toLocaleString('en-IN')}</b> {plan.priceNote}
      </p>
      <ul className={styles.features}>
        {plan.features.map(({ id, text }) => (
          <li key={id}>
            <CircleCheck size={19} aria-hidden="true" />
            {text}
          </li>
        ))}
      </ul>
      <div className={styles.action}>
        {plan.terms && <p className={styles.terms}>{plan.terms}</p>}
        <ButtonLink
          href={plan.button.url}
          variant={plan.highlighted ? 'primary' : 'secondary'}
          arrow={Boolean(plan.highlighted)}
          block
        >
          {plan.button.label}
        </ButtonLink>
      </div>
    </article>
  )
}
