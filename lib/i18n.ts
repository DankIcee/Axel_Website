/** In the order the language menu shows them. */
export const LANGS = {
  // Western digits, as used in the UAE.
  ar: { name: 'العربية', dir: 'rtl', locale: 'ar-AE-u-nu-latn', og: 'ar_AE' },
  en: { name: 'English', dir: 'ltr', locale: 'en-GB', og: 'en_GB' },
  fr: { name: 'Français', dir: 'ltr', locale: 'fr-FR', og: 'fr_FR' },
  it: { name: 'Italiano', dir: 'ltr', locale: 'it-IT', og: 'it_IT' },
} as const

export type Lang = keyof typeof LANGS
/** English text to its translation. */
export type Dictionary = Record<string, string>
export type Translate = (text: string, values?: Record<string, string | number>) => string

export const isLang = (x: string): x is Lang => Object.hasOwn(LANGS, x)

export const translator =
  (dictionary: Dictionary): Translate =>
  (text, values = {}) =>
    (dictionary[text] ?? text).replace(/\{(\w+)\}/g, (all, key) => String(values[key] ?? all))

/** English lives at the root, the other languages under /ar, /fr and /it. */
export const localPath = (lang: Lang, path: string) => (lang === 'en' ? path : `/${lang}${path === '/' ? '' : path.replace(/^\/(?=#)/, '')}`)
