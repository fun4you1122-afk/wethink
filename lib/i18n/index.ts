/* ────────────────────────────────────────────────────────────
   Two languages, one set of pages.

   English keeps the bare paths it has always had, because printed QR
   codes on the Marhaba panels, the standee and the business cards point
   at them. Arabic lives under /ar. A middleware rewrite sends every
   English request to the same [lang] tree without changing the URL the
   visitor sees, so /services renders app/[lang]/(site)/services with
   lang="en" while the address bar still reads /services.
   ──────────────────────────────────────────────────────────── */

export const LANGS = ['en', 'ar'] as const
export type Lang = (typeof LANGS)[number]

export const DEFAULT_LANG: Lang = 'en'

export function isLang(v: string | undefined): v is Lang {
  return v === 'en' || v === 'ar'
}

/** The reading direction, which drives `dir` on <html> and every logical property. */
export const DIR: Record<Lang, 'ltr' | 'rtl'> = { en: 'ltr', ar: 'rtl' }

/** What the <html lang> attribute and hreflang tags carry. */
export const HTML_LANG: Record<Lang, string> = { en: 'en-AE', ar: 'ar-AE' }

/** The name each language calls itself, for the switch. */
export const LANG_NAME: Record<Lang, string> = { en: 'English', ar: 'العربية' }

/** A string that exists in both languages. Every piece of copy on the site is one of these. */
export type L = { en: string; ar: string }
/** A list that exists in both languages. */
export type LList = { en: string[]; ar: string[] }

export function t(value: L, lang: Lang): string {
  return value[lang]
}
export function tl(value: LList, lang: Lang): string[] {
  return value[lang]
}

/**
 * The public URL for an internal path in a given language.
 * English returns the bare path; Arabic prefixes /ar. Pass paths with a
 * leading slash and no language segment: href('/services', 'ar') is '/ar/services'.
 */
export function href(path: string, lang: Lang): string {
  const clean = path === '/' ? '' : path.replace(/\/$/, '')
  return lang === 'en' ? clean || '/' : `/ar${clean}`
}

/** The same page in the other language, for the switch and for hreflang. */
export function otherLang(lang: Lang): Lang {
  return lang === 'en' ? 'ar' : 'en'
}

/**
 * Strip the language segment from a pathname the browser reports, so the
 * switch can rebuild it in the other language.
 */
export function stripLang(pathname: string): string {
  return pathname.replace(/^\/ar(?=\/|$)/, '') || '/'
}

/** The plain form of a string that carries a highlighted word. */
export function plain(text: string): string {
  return text.replace(/<\/?em>/g, '')
}

/** Arabic-Indic digits, used only where a figure is decorative rather than data. */
export function toArabicDigits(s: string): string {
  return s.replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)])
}
