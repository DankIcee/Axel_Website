/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'images.unsplash.com' }],
  },
  async redirects() {
    return [{ source: '/portfolio', destination: '/work', permanent: true }]
  },
}

module.exports = nextConfig
