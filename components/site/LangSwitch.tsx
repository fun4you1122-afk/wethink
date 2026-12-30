'use client'

import { usePathname } from 'next/navigation'
import { LANG_NAME, href, otherLang, stripLang, type Lang } from '@/lib/i18n'

/**
 * The other language, at the same page.
 *
 * A plain anchor rather than a Link: English and Arabic are separate
 * documents because `dir` lives on <html>, so the switch is a real
 * navigation, not a client transition.
 */
export default function LangSwitch({ lang, className = '' }: { lang: Lang; className?: string }) {
  const pathname = usePathname() || '/'
  const other = otherLang(lang)
  const target = href(stripLang(pathname), other)
  return (
    <a
      href={target}
      hrefLang={other}
      lang={other}
      className={`lang-switch ${className}`.trim()}
      aria-label={`${LANG_NAME[other]}`}
    >
      {LANG_NAME[other]}
    </a>
  )
}
