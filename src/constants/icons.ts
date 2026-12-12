export const iconNames = [
  'arrow',
  'bot',
  'calendar',
  'clock',
  'globe',
  'graduation',
  'grid',
  'help',
  'landmark',
  'layers',
  'list',
  'message',
  'route',
  'send',
  'shield',
  'user',
  'users',
] as const

export type IconName = (typeof iconNames)[number]
