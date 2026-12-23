'use client'

import NextLink from 'next/link'
import { useSelectedLayoutSegments } from 'next/navigation'
import { createContext, useContext, useMemo, type ComponentProps, type ReactNode } from 'react'
import { LANGS, localPath, translator, type Dictionary, type Lang, type Translate } from '@/lib/i18n'

const LangContext = createContext<{ lang: Lang; t: Translate }>({ lang: 'en', t: translator({}) })

export function LangProvider({ lang, dictionary, children }: { lang: Lang; dictionary: Dictionary; children: ReactNode }) {
  const value = useMemo(() => ({ lang, t: translator(dictionary) }), [lang, dictionary])
  return <LangContext value={value}>{children}</LangContext>
}

export function useLang() {
  const { lang, t } = useContext(LangContext)
  return { lang, t, ...LANGS[lang] }
}

/** next/link that stays in the visitor's language. */
export function Link({ href, ...rest }: Omit<ComponentProps<typeof NextLink>, 'href'> & { href: string }) {
  return <NextLink href={localPath(useLang().lang, href)} {...rest} />
}

/** The current page without its language. Call it from the root layout only. The address bar cannot be used, because English pages are served by a rewrite. */
export const usePath = () => `/${useSelectedLayoutSegments().join('/')}`

/** The current page in each language. Plain links, so the page reloads with the right direction. */
export function LangLinks({ className }: { className?: string }) {
  const { lang } = useLang()
  const path = usePath()
  return (
    <ul className={`langs ${className ?? ''}`}>
      {(Object.keys(LANGS) as Lang[]).map((l) => (
        <li key={l}>
          <a href={localPath(l, path)} lang={l} hrefLang={l} aria-current={l === lang ? 'true' : undefined}>
            {LANGS[l].name}
          </a>
        </li>
      ))}
    </ul>
  )
}
