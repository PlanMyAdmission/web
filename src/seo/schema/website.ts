import { serverURL } from '../serverURL'

export function websiteSchema(name: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${serverURL}/#website`,
    name,
    url: serverURL,
    inLanguage: 'en-IN',
    publisher: { '@id': `${serverURL}/#organization` },
  }
}
