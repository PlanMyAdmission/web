import {
  ArrowRight,
  Bot,
  CalendarDays,
  CircleHelp,
  Clock3,
  Globe,
  GraduationCap,
  Landmark,
  Layers,
  LayoutGrid,
  ListChecks,
  MessageCircle,
  Route,
  Send,
  ShieldCheck,
  UserRound,
  UsersRound,
  type LucideIcon,
} from 'lucide-react'

import type { IconName } from '@/constants/icons'

const icons: Record<IconName, LucideIcon> = {
  arrow: ArrowRight,
  bot: Bot,
  calendar: CalendarDays,
  clock: Clock3,
  globe: Globe,
  graduation: GraduationCap,
  grid: LayoutGrid,
  help: CircleHelp,
  landmark: Landmark,
  layers: Layers,
  list: ListChecks,
  message: MessageCircle,
  route: Route,
  send: Send,
  shield: ShieldCheck,
  user: UserRound,
  users: UsersRound,
}

export function Icon({ name, size = 22 }: { name: IconName; size?: number }) {
  const Glyph = icons[name]
  return <Glyph size={size} strokeWidth={1.9} aria-hidden="true" />
}
