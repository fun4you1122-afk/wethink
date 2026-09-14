import type { Metadata } from 'next'
import { COMPANY, POSITIONING } from '@/content/company'
import { href, type Lang } from '@/lib/i18n'

/* Titles, descriptions and the language alternates, in one place, so the
   two language trees can never drift apart in the head. */

const TITLE: Record<Lang, string> = {
  en: 'WeThink | Technology and consulting, Abu Dhabi',
  ar: 'وي ثينك | تقنية واستشارات، أبوظبي',
}

export function siteMetadata(lang: Lang): Metadata {
  return {
    metadataBase: new URL('https://www.wethink.ae'),
    title: { default: TITLE[lang], template: `%s | WeThink` },
    description: POSITIONING[lang],
    alternates: {
      canonical: href('/', lang),
      languages: { 'en-AE': '/', 'ar-AE': '/ar', 'x-default': '/' },
    },
    openGraph: {
      title: TITLE[lang],
      description: POSITIONING[lang],
      url: href('/', lang),
      siteName: COMPANY.name,
      locale: lang === 'ar' ? 'ar_AE' : 'en_AE',
      type: 'website',
    },
    twitter: { card: 'summary_large_image', title: TITLE[lang], description: POSITIONING[lang] },
  }
}

/** A page's own head, with both language alternates pointing at the same page. */
export function pageMetadata(
  lang: Lang,
  path: string,
  title: string,
  description: string,
): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: href(path, lang),
      languages: { 'en-AE': href(path, 'en'), 'ar-AE': href(path, 'ar'), 'x-default': href(path, 'en') },
    },
    openGraph: { title, description, url: href(path, lang), locale: lang === 'ar' ? 'ar_AE' : 'en_AE' },
  }
}
