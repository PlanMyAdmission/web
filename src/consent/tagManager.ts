import { consentCategories, type ConsentChoice, type ConsentSignal } from './categories'

declare global {
  interface Window {
    dataLayer?: unknown[]
  }
}

type ConsentSignals = Partial<Record<ConsentSignal, 'granted' | 'denied'>>

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID

let loaded = false

const dataLayer = () => {
  window.dataLayer ??= []
  return window.dataLayer
}

function gtag(command: 'consent', action: 'default' | 'update', signals: ConsentSignals): void
function gtag() {
  dataLayer().push(arguments)
}

const signalsFor = (choice: ConsentChoice) => {
  const signals: ConsentSignals = {}
  for (const category of consentCategories) {
    const granted = category.id === 'necessary' || choice[category.id]
    for (const signal of category.signals) signals[signal] = granted ? 'granted' : 'denied'
  }
  return signals
}

export function applyToTagManager(choice: ConsentChoice) {
  if (loaded) {
    gtag('consent', 'update', signalsFor(choice))
    return
  }
  if (!GTM_ID || !(choice.analytics || choice.marketing)) return

  gtag('consent', 'default', signalsFor(choice))
  dataLayer().push({ 'gtm.start': Date.now(), event: 'gtm.js' })
  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_ID)}`
  document.head.appendChild(script)
  loaded = true
}

export function trackEvent(event: string, params: Record<string, string> = {}) {
  if (loaded) dataLayer().push({ event, ...params })
}
