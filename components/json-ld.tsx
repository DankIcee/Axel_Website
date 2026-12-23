import { localPath, type Lang } from '@/lib/i18n'
import { SITE } from '@/lib/site'
import { Link } from './lang'

/** Structured data for search engines. */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c') }} />
}

/** Where this page sits, for visitors and for search engines, as [name, address] pairs. */
export function Breadcrumbs({ lang, trail }: { lang: Lang; trail: [string, string][] }) {
  const items = [['Asyxa', '/'], ...trail].map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE.url + localPath(lang, path) }))
  const last = trail.length - 1
  return (
    <>
      <JsonLd data={{ '@type': 'BreadcrumbList', itemListElement: items }} />
      <ol className="crumbs">
        {trail.map(([name, path], i) => (
          <li key={path}>{i === last ? <span aria-current="page">{name}</span> : <Link href={path}>{name}</Link>}</li>
        ))}
      </ol>
    </>
  )
}
