import type { MetadataRoute } from 'next'
import { SERVICES } from '@/content/services'
import { WORK } from '@/content/work'
import { POSTS } from '@/content/insights'
import { LANGS, href } from '@/lib/i18n'

const BASE = 'https://www.wethink.ae'

/** Every page, in both languages, each pointing at its counterpart. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/',
    '/services',
    ...SERVICES.map((s) => `/services/${s.slug}`),
    '/work',
    ...WORK.map((w) => `/work/${w.slug}`),
    '/about',
    '/blog',
    ...POSTS.map((p) => `/blog/${p.slug}`),
    '/contact',
    '/company-profile',
  ]

  return paths.flatMap((path) =>
    LANGS.map((lang) => ({
      url: `${BASE}${href(path, lang)}`,
      changeFrequency: 'monthly' as const,
      priority: path === '/' ? 1 : 0.7,
      alternates: {
        languages: Object.fromEntries(
          LANGS.map((l) => [l === 'en' ? 'en-AE' : 'ar-AE', `${BASE}${href(path, l)}`]),
        ),
      },
    })),
  )
}
