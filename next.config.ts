import type { NextConfig } from 'next'

const config: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      // English has no prefix.
      { source: '/en', destination: '/', permanent: true },
      { source: '/en/:path*', destination: '/:path*', permanent: true },
      // Addresses from the previous site.
      { source: '/apps', destination: '/ai', permanent: true },
      { source: '/clients', destination: '/work', permanent: true },
      { source: '/portfolio', destination: '/work', permanent: true },
      { source: '/industries', destination: '/services', permanent: true },
    ]
  },
  async rewrites() {
    return [
      { source: '/', destination: '/en' },
      { source: '/:path((?!(?:en|ar|fr|it)(?:/|$)|_next/|api/).*)', destination: '/en/:path' },
    ]
  },
}

export default config
