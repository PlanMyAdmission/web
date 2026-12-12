import { JsonLd } from '@/components/JsonLd'
import type { PricingPlansBlock } from '@/payload-types'
import { plansSchema } from '@/seo/schema/plans'
import { ComparisonTable } from './ComparisonTable'
import { PlanCard } from './PlanCard'
import styles from './styles.module.css'

export function PricingPlansComponent({ heading, subcopy, plans, comparison }: PricingPlansBlock) {
  return (
    <section className={styles.section}>
      <JsonLd data={plansSchema(plans)} />
      <div className={styles.wrap}>
        <div className={styles.head}>
          <h1>{heading}</h1>
          {subcopy && <p>{subcopy}</p>}
        </div>
        <div className={styles.plans}>
          {plans.map((plan) => (
            <PlanCard key={plan.id} plan={plan} />
          ))}
        </div>
        {comparison && comparison.length > 0 && (
          <ComparisonTable plans={plans} comparison={comparison} />
        )}
      </div>
    </section>
  )
}
