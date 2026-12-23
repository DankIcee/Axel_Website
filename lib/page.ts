import type { Metadata } from 'next'
import { ar } from './ar.ts'
import { fr } from './fr.ts'
import { it } from './it.ts'
import { LANGS, isLang, localPath, translator, type Dictionary, type Lang } from './i18n.ts'

export const DICTIONARIES: Record<Lang, Dictionary> = { en: {}, ar, fr, it }

export type LangProps = { params: Promise<{ lang: string }> }

/** The language of a page and its translate function, from the route params. */
export async function pageLang(params: Promise<{ lang: string }>) {
  const { lang: raw } = await params
  const lang: Lang = isLang(raw) ? raw : 'en'
  return { lang, t: translator(DICTIONARIES[lang]) }
}

/** The same page in every language, for search engines. */
export const languages = (path: string) => ({
  ...Object.fromEntries((Object.keys(LANGS) as Lang[]).map((l) => [l, localPath(l, path)])),
  'x-default': path,
})

export function meta(lang: Lang, path: string, title?: string, description?: string): Metadata {
  return { title, description, alternates: { canonical: localPath(lang, path), languages: languages(path) } }
}
