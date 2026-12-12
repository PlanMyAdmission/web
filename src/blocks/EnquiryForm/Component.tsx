import { PlanForm } from '@/components/forms/PlanForm'
import { SectionHeading } from '@/components/ui/SectionHeading'
import type { EnquiryFormBlock } from '@/payload-types'
import { whatsappUrl } from '@/utilities/contact'
import { getSiteGlobals } from '@/utilities/getGlobals'
import { upcomingIntakes } from '@/utilities/intakes'
import styles from './styles.module.css'

export async function EnquiryFormComponent({ heading, subcopy }: EnquiryFormBlock) {
  const { settings } = await getSiteGlobals()
  const phone = settings.contact?.phone

  return (
    <section className={styles.section} id="plan">
      <div className={styles.wrap}>
        <SectionHeading heading={heading} subcopy={subcopy} centered />
        <div className={styles.panel}>
          <PlanForm intakes={upcomingIntakes()} whatsapp={phone ? whatsappUrl(phone) : undefined} />
        </div>
      </div>
    </section>
  )
}
