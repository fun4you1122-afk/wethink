'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import WMark from '@/components/kit/WMark'
import LangSwitch from './LangSwitch'
import { COMPANY, NAV } from '@/content/company'
import { UI } from '@/content/ui'
import { href, stripLang, type Lang } from '@/lib/i18n'

/**
 * A white bar on paper, from the first frame.
 *
 * It hides once you are clearly reading down the page and returns the
 * moment you scroll back up, so the page keeps its full height while you
 * read and the way out is never more than a flick away.
 */
export default function Navbar({ lang }: { lang: Lang }) {
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = stripLang(usePathname() || '/')

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      if (y > 300 && y > last) setHidden(true)
      else if (y < last - 4 || y < 250) setHidden(false)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <header className={`nav ${hidden ? 'nav-hidden' : ''}`.trim()}>
      <div className="nav-bar container-w">
        <Link href={href('/', lang)} className="nav-logo" aria-label="WeThink">
          <WMark size={30} />
          <span className="nav-name">WeThink</span>
        </Link>

        <nav className="nav-links" aria-label="Primary">
          {NAV.map((item) => (
            <Link
              key={item.path}
              href={href(item.path, lang)}
              className={`nav-link ${pathname.startsWith(item.path) ? 'on' : ''}`.trim()}
            >
              {item.label[lang]}
            </Link>
          ))}
        </nav>

        <div className="nav-end">
          <LangSwitch lang={lang} />
          <a
            className="nav-wa"
            href={COMPANY.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 1.83c2.16 0 4.19.84 5.72 2.37a8.03 8.03 0 0 1 2.37 5.72c0 4.46-3.63 8.08-8.09 8.08a8.2 8.2 0 0 1-4.14-1.13l-.3-.18-3.07.81.82-3-.19-.31a8.03 8.03 0 0 1-1.23-4.28c0-4.46 3.63-8.08 8.11-8.08Zm-2.6 4.02c-.2 0-.52.08-.8.38-.28.3-1.05 1.02-1.05 2.49s1.08 2.89 1.23 3.09c.15.2 2.08 3.18 5.06 4.34 2.47.96 2.98.77 3.51.72.53-.05 1.72-.7 1.96-1.38.24-.68.24-1.26.17-1.38-.07-.12-.27-.2-.57-.35-.3-.15-1.72-.85-1.99-.95-.27-.1-.46-.15-.66.15-.2.3-.75.95-.92 1.15-.17.2-.34.22-.63.07-.3-.15-1.24-.46-2.37-1.46-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.65-1.62-.9-2.22-.23-.57-.47-.49-.65-.5h-.55Z" />
            </svg>
          </a>
          <Link href={href('/contact', lang)} className="btn btn-solid nav-cta">
            <span className="btn-bg" aria-hidden="true" />
            <span className="btn-inner">{UI.startConversation[lang]}</span>
          </Link>
          <button
            type="button"
            className="nav-burger"
            aria-expanded={open}
            aria-label={open ? UI.close[lang] : UI.menu[lang]}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <div className={`nav-drawer ${open ? 'on' : ''}`.trim()} hidden={!open}>
        <nav aria-label="Primary">
          {NAV.map((item) => (
            <Link key={item.path} href={href(item.path, lang)} className="nav-drawer-link">
              {item.label[lang]}
            </Link>
          ))}
        </nav>
        <div className="nav-drawer-foot">
          <a href={COMPANY.whatsapp} target="_blank" rel="noopener noreferrer">
            {COMPANY.phone}
          </a>
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
          <LangSwitch lang={lang} />
        </div>
      </div>
    </header>
  )
}
