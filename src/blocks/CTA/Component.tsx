import { CTABanner } from '@/components/ui/CTABanner'
import type { CTABlock } from '@/payload-types'

export function CTAComponent({ heading, subcopy, buttons }: CTABlock) {
  return <CTABanner heading={heading} subcopy={subcopy} buttons={buttons} />
}
