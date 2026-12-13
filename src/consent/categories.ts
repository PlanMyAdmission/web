export type ConsentSignal =
  'analytics_storage' | 'ad_storage' | 'ad_user_data' | 'ad_personalization'

type Vendor = {
  name: string
  cookies: string[]
}

export const optionalCategoryIds = ['analytics', 'marketing'] as const

export type OptionalCategoryId = (typeof optionalCategoryIds)[number]

export type ConsentChoice = Record<OptionalCategoryId, boolean>

type ConsentCategory = {
  id: 'necessary' | OptionalCategoryId
  title: string
  description: string
  required: boolean
  signals: ConsentSignal[]
  vendors: Vendor[]
}

export const consentCategories: ConsentCategory[] = [
  {
    id: 'necessary',
    title: 'Necessary',
    description: 'Keep the site, your AI results and the chat assistant working.',
    required: true,
    signals: [],
    vendors: [
      { name: 'Plan My Admission', cookies: ['pma_consent', 'pma_visitor', 'payload-token'] },
      { name: 'our chat assistant', cookies: [] },
    ],
  },
  {
    id: 'analytics',
    title: 'Analytics',
    description:
      'Show us which pages are useful and how people move through the site, so we can improve it.',
    required: false,
    signals: ['analytics_storage'],
    vendors: [
      { name: 'Google Analytics', cookies: ['_ga', '_ga_*'] },
      { name: 'Microsoft Clarity', cookies: ['_clck', '_clsk'] },
    ],
  },
  {
    id: 'marketing',
    title: 'Marketing',
    description: 'Measure our ads and show you relevant ones on other sites.',
    required: false,
    signals: ['ad_storage', 'ad_user_data', 'ad_personalization'],
    vendors: [],
  },
]

export const visibleCategories = consentCategories.filter(
  (category) => category.required || category.vendors.length > 0,
)

const isOffered = (id: OptionalCategoryId) =>
  visibleCategories.some((category) => category.id === id)

export const choiceForAll = (granted: boolean): ConsentChoice => ({
  analytics: granted && isOffered('analytics'),
  marketing: granted && isOffered('marketing'),
})
