import { withPayload } from '@payloadcms/next/withPayload'
import { withSentryConfig } from '@sentry/nextjs/config'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

import { studentPortal } from './src/constants/studentPortal'

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)

const nextConfig: NextConfig = {
  output: 'standalone',
  headers: async () => [
    {
      source: '/admin/:path*',
      headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
    },
  ],
  redirects: async () => [
    { source: '/login', destination: studentPortal.logIn, permanent: false },
    { source: '/dashboard/:path*', destination: studentPortal.logIn, permanent: false },
    { source: '/sign-up', destination: studentPortal.signUp, permanent: false },
    { source: '/register', destination: studentPortal.signUp, permanent: false },
  ],
  images: {
    localPatterns: [{ pathname: '/api/media/file/**' }, { pathname: '/media/**' }],
    remotePatterns: [{ protocol: 'https', hostname: 'storage.googleapis.com' }],
    minimumCacheTTL: 60 * 60 * 24 * 31,
  },
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }

    return webpackConfig
  },
  turbopack: {
    root: path.resolve(dirname),
  },
}

export default withSentryConfig(withPayload(nextConfig, { devBundleServerPackages: false }), {
  project: 'pma-web',
  authToken: process.env.SENTRY_AUTH_TOKEN,
  silent: !process.env.CI,
  widenClientFileUpload: true,
  tunnelRoute: '/monitoring',
  sourcemaps: {
    disable: !process.env.SENTRY_AUTH_TOKEN,
  },
})
