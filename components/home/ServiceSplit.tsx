'use client'

import Rich from '@/components/kit/Rich'
import { useState } from 'react'
import Link from 'next/link'
import MediaSlot from '@/components/kit/MediaSlot'
import Button from '@/components/kit/Button'
import { SERVICES, serviceTitle, serviceSummary, serviceCovers } from '@/content/services'
import { HOME } from '@/content/home'
import { UI } from '@/content/ui'
import { href, toArabicDigits, type Lang } from '@/lib/i18n'

/**
 * The five lines, as a list you read down and a picture that follows you.
 *
 * On a phone it becomes an accordion, because a split that depends on
 * hovering has nothing to respond to on touch.
 */
export default function ServiceSplit({ lang }: { lang: Lang }) {
  const [active, setActive] = useState(0)
  const s = SERVICES[active]

  return (
    <section className="section-y split" id="services">
      <div className="container-w">
        <div className="split-head">
          <div>
            <p className="eyebrow">{UI.eyebrow.whatWeDo[lang]}</p>
            <h2 className="split-title"><Rich text={HOME.services.title[lang]} /></h2>
          </div>
          <p className="lead muted split-note">{HOME.services.note[lang]}</p>
        </div>

        <div className="split-grid">
          <ul className="split-list">
            {SERVICES.map((item, i) => {
              const n = String(i + 1).padStart(2, '0')
              return (
                <li key={item.slug}>
                  <button
                    type="button"
                    className={`split-item ${i === active ? 'on' : ''}`.trim()}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    aria-expanded={i === active}
                  >
                    <span className="split-n">{lang === 'ar' ? toArabicDigits(n) : n}</span>
                    <span className="split-name">{serviceTitle(item, lang)}</span>
                  </button>
                  <div className={`split-panel ${i === active ? 'on' : ''}`.trim()}>
                    <p className="split-summary">{serviceSummary(item, lang)}</p>
                    <p className="split-covers muted">
                      {serviceCovers(item, lang).slice(0, 3).join(' · ')}
                    </p>
                    <div className="split-media-sm">
                      <MediaSlot id={item.slot} lang={lang} ratio="3/2" sizes="100vw" />
                    </div>
                    <Link href={href(`/services/${item.slug}`, lang)} className="split-more">
                      {UI.discoverMore[lang]}
                    </Link>
                  </div>
                </li>
              )
            })}
          </ul>

          <div className="split-media">
            <MediaSlot key={s.slug} id={s.slot} lang={lang} ratio="4/5" sizes="(min-width:900px) 44vw, 100vw" />
            <div className="split-caption">
              <p className="split-caption-sum">{serviceSummary(s, lang)}</p>
              <Button href={href(`/services/${s.slug}`, lang)} variant="arrow">
                {UI.discoverMore[lang]}
              </Button>
            </div>
          </div>
        </div>

        <div className="split-all">
          <Button href={href('/services', lang)} variant="outline">
            {UI.seeAllServices[lang]}
          </Button>
        </div>
      </div>
    </section>
  )
}
