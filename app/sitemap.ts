import type { MetadataRoute } from 'next'
import { LANGS, localPath, type Lang } from '@/lib/i18n'
import { languages } from '@/lib/page'
import { PROJECTS, SERVICES, SITE } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', '/services', ...SERVICES.map((s) => `/${s.slug}`), '/work', ...PROJECTS.map((p) => `/work/${p.id}`), '/about', '/faq', '/contact', '/book']
  return paths.flatMap((path) => {
    const all = Object.fromEntries(Object.entries(languages(path)).map(([l, p]) => [l, SITE.url + p]))
    return (Object.keys(LANGS) as Lang[]).map((l) => ({ url: SITE.url + localPath(l, path), alternates: { languages: all } }))
  })
}
