import type { Metadata, Viewport } from 'next'
import { Inter, Manrope } from 'next/font/google'
import Script from 'next/script'
import React from 'react'

import { JsonLd } from '@/components/JsonLd'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { ConsentManager } from '@/consent/ConsentManager'
import { organizationSchema } from '@/seo/schema/organization'
import { websiteSchema } from '@/seo/schema/website'
import { serverURL } from '@/seo/serverURL'
import { getSiteGlobals } from '@/utilities/getGlobals'
import { defaultOgImage } from '@/utilities/ogImage'
import './styles.css'

const manrope = Manrope({ subsets: ['latin'], variable: '--font-display' })
const inter = Inter({ subsets: ['latin'], variable: '--font-text' })

export const dynamic = 'force-dynamic'

export const viewport: Viewport = { themeColor: '#ffffff', colorScheme: 'light' }

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getSiteGlobals()
  return {
    metadataBase: new URL(serverURL),
    applicationName: settings.siteName,
    title: {
      template: `%s | ${settings.siteName}`,
      default: settings.defaultMeta?.title || settings.siteName,
    },
    description: settings.defaultMeta?.description || undefined,
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      siteName: settings.siteName,
      images: [defaultOgImage],
    },
    twitter: { card: 'summary_large_image' },
    formatDetection: { telephone: false },
  }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { header, footer, settings } = await getSiteGlobals()
  return (
    <html lang="en-IN" className={`${manrope.variable} ${inter.variable}`}>
      <body>
        <JsonLd data={organizationSchema(settings)} />
        <JsonLd data={websiteSchema(settings.siteName)} />
        <Header header={header} />
        <main>{children}</main>
        <Footer footer={footer} settings={settings} />
        <ConsentManager />
        <digiiq-chatbot
          agent-id="fdaa550e-e415-4c40-bd41-4ef446c70b8e"
          data-clarity-mask="true"
        ></digiiq-chatbot>
        <Script src="https://hey.duvi.ai/scripts/chat-bot-widget.js" strategy="lazyOnload" />
      </body>
    </html>
  )
}
