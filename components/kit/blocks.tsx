import Rich from '@/components/kit/Rich'
import Link from 'next/link'
import Button from './Button'
import MediaSlot from './MediaSlot'
import Reveal from '@/components/motion/Reveal'
import { href, toArabicDigits, type Lang } from '@/lib/i18n'
import { UI } from '@/content/ui'

/* ────────────────────────────────────────────────────────────
   The block kit every inner page is built from, so a page is a
   sequence of these rather than a new layout each time.
   ──────────────────────────────────────────────────────────── */

export function PageBanner({
  lang,
  eyebrow,
  title,
  intro,
  crumb,
}: {
  lang: Lang
  eyebrow?: string
  title: string
  intro?: string
  crumb?: { label: string; path: string }
}) {
  return (
    <header className="banner">
      <div className="container-w">
        {crumb && (
          <nav className="crumb" aria-label="Breadcrumb">
            <Link href={href('/', lang)}>{lang === 'ar' ? 'الرئيسية' : 'Home'}</Link>
            <span aria-hidden="true">/</span>
            <Link href={href(crumb.path, lang)}>{crumb.label}</Link>
          </nav>
        )}
        <div className="banner-grid">
          <div>
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h1 className="banner-title"><Rich text={title} /></h1>
          </div>
          {intro && <p className="lead banner-intro">{intro}</p>}
        </div>
      </div>
    </header>
  )
}

export function BannerImage({ lang, slot, ratio = '3/2' }: { lang: Lang; slot: string; ratio?: '3/2' | '16/9' }) {
  return (
    <div className="banner-image container-w">
      <MediaSlot id={slot} lang={lang} ratio={ratio} sizes="(min-width:1200px) 1136px, 100vw" />
    </div>
  )
}

export function TwoColumn({
  title,
  children,
  aside,
}: {
  title: string
  children: React.ReactNode
  aside?: React.ReactNode
}) {
  return (
    <section className="section-y">
      <div className="container-w two-col">
        <h2 className="two-col-title">{title}</h2>
        <div className="two-col-body">
          {children}
          {aside}
        </div>
      </div>
    </section>
  )
}

export function NumberedRows({
  lang,
  title,
  eyebrow,
  items,
}: {
  lang: Lang
  title?: string
  eyebrow?: string
  items: { k: string; v?: string; path?: string }[]
}) {
  return (
    <section className="section-y rows-sec">
      <div className="container-w">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        {title && <h2 className="rows-title"><Rich text={title} /></h2>}
        <ol className="rows">
          {items.map((item, i) => {
            const n = String(i + 1).padStart(2, '0')
            const body = (
              <>
                <span className="row-n">{lang === 'ar' ? toArabicDigits(n) : n}</span>
                <span className="row-body">
                  <span className="row-k">{item.k}</span>
                  {item.v && <span className="row-v muted">{item.v}</span>}
                </span>
                {item.path && (
                  <span className="row-go" aria-hidden="true">
                    <svg viewBox="0 0 16 16" fill="none">
                      <path d="M5.5 3.5 10 8l-4.5 4.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                )}
              </>
            )
            return (
              <li key={item.k}>
                <Reveal delay={i * 60}>
                  {item.path ? (
                    <Link href={href(item.path, lang)} className="row row-link">
                      {body}
                    </Link>
                  ) : (
                    <div className="row">{body}</div>
                  )}
                </Reveal>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

export function Chips({ label, items }: { label?: string; items: string[] }) {
  return (
    <div className="chips-block">
      {label && <p className="eyebrow">{label}</p>}
      <ul className="chips">
        {items.map((c) => (
          <li className="chip" key={c}>
            {c}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Outcome({ label, value }: { label: string; value: string }) {
  return (
    <div className="outcome">
      <p className="outcome-k">{label}</p>
      <p className="outcome-v">{value}</p>
    </div>
  )
}

export function EnquiryStrip({ lang, title, note }: { lang: Lang; title: string; note?: string }) {
  return (
    <section className="section-y enq">
      <div className="container-w enq-inner">
        <div>
          <h2 className="enq-title">{title}</h2>
          {note && <p className="lead muted enq-note">{note}</p>}
        </div>
        <div className="enq-actions">
          <Button href={href('/contact', lang)}>{UI.startConversation[lang]}</Button>
          <Button href="https://wa.me/971503125078" variant="outline" external>
            WhatsApp
          </Button>
        </div>
      </div>
    </section>
  )
}
