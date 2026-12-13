import { consentCategories, type OptionalCategoryId } from './categories'

const parentDomains = (hostname: string) => {
  const labels = hostname.split('.')
  return labels.slice(0, -1).map((_, index) => `.${labels.slice(index).join('.')}`)
}

const matches = (pattern: string, name: string) =>
  pattern.endsWith('*') ? name.startsWith(pattern.slice(0, -1)) : name === pattern

export function expireCookies(categoryIds: readonly OptionalCategoryId[]) {
  const patterns = consentCategories
    .filter((category) => categoryIds.some((id) => id === category.id))
    .flatMap((category) => category.vendors.flatMap((vendor) => vendor.cookies))

  const names = document.cookie
    .split('; ')
    .map((pair) => pair.split('=')[0])
    .filter((name) => patterns.some((pattern) => matches(pattern, name)))

  const expiry = 'Max-Age=0; Path=/'
  for (const name of names) {
    document.cookie = `${name}=; ${expiry}`
    for (const domain of parentDomains(location.hostname))
      document.cookie = `${name}=; ${expiry}; Domain=${domain}`
  }
}
