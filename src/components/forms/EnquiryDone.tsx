import { CircleCheck } from 'lucide-react'

import { ButtonLink } from '@/components/ui/Button'
import styles from './EnquiryDone.module.css'

export function EnquiryDone({ whatsapp }: { whatsapp?: string }) {
  return (
    <div className={styles.done} role="status">
      <CircleCheck size={36} aria-hidden="true" />
      <h3>You&apos;re one step closer</h3>
      <p>
        We have your request. A counsellor will call or WhatsApp you to ask about your marks, budget
        and target countries, then share a first plan.
      </p>
      <div className={styles.actions}>
        {whatsapp && <ButtonLink href={whatsapp}>WhatsApp the team now</ButtonLink>}
        <ButtonLink href="/tools/university-match" variant="secondary">
          Try the university matchmaker
        </ButtonLink>
      </div>
    </div>
  )
}
