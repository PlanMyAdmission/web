import type { PricingPlansBlock } from '@/payload-types'
import styles from './styles.module.css'

export function ComparisonTable({
  plans,
  comparison,
}: {
  plans: PricingPlansBlock['plans']
  comparison: NonNullable<PricingPlansBlock['comparison']>
}) {
  return (
    <div className={styles.comparison}>
      <h2>Compare at a glance</h2>
      <div className={styles.scroll}>
        <table>
          <thead>
            <tr>
              <th scope="col">What you get</th>
              {plans.map(({ id, name }) => (
                <th key={id} scope="col">
                  {name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {comparison.map(({ id, feature, values }) => (
              <tr key={id}>
                <th scope="row">{feature}</th>
                {values.map((value) => (
                  <td key={value.id}>{value.text}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
