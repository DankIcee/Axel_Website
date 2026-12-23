import { defineCloudflareConfig } from '@opennextjs/cloudflare'
import staticAssetsIncrementalCache from '@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache'

export default {
  // Every page is prepared at build time. Without this, each visit renders it again and can exceed Cloudflare's processing limit (error 1102).
  ...defineCloudflareConfig({ incrementalCache: staticAssetsIncrementalCache, enableCacheInterception: true }),
  // `npm run build` runs this whole Cloudflare build, so the Next.js part has to be named.
  buildCommand: 'npx next build',
}
