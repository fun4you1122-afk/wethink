import { notFound } from 'next/navigation'
import Image from 'next/image'
import { PageBanner, EnquiryStrip, NumberedRows } from '@/components/kit/blocks'
import { POSTS } from '@/content/insights'
import { SERVICES, serviceShort } from '@/content/services'
import { HOME } from '@/content/home'
import { UI } from '@/content/ui'
import type { Lang } from '@/lib/i18n'

export default function Article({ lang, slug }: { lang: Lang; slug: string }) {
  const p = POSTS.find((x) => x.slug === slug)
  if (!p) notFound()

  const line = SERVICES.find((s) => s.id === p.line)
  const fmt = new Intl.DateTimeFormat(lang === 'ar' ? 'ar-AE' : 'en-GB', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
  const others = POSTS.filter((x) => x.slug !== slug)

  return (
    <div className="newkit">
      <PageBanner
        lang={lang}
        crumb={{ label: UI.eyebrow.latestThinking[lang], path: '/blog' }}
        eyebrow={line ? serviceShort(line, lang) : undefined}
        title={p.title[lang]}
        intro={p.excerpt[lang]}
      />

      {p.image && (
        <div className="banner-image container-w">
          <div className="slot slot-round" style={{ aspectRatio: '16 / 9' }}>
            <Image src={p.image} alt="" fill sizes="(min-width:1200px) 1136px, 100vw" className="slot-img" />
          </div>
        </div>
      )}

      <article className="section-y">
        <div className="container-w prose">
          <p className="prose-meta">
            <time dateTime={p.date}>{fmt.format(new Date(p.date))}</time>
            {p.updated && (
              <span className="muted">
                {lang === 'ar' ? ' · محدَّث سبتمبر ٢٠٢٦' : ' · Updated September 2026'}
              </span>
            )}
          </p>
          {p.body.map((block, i) =>
            block.h ? (
              <h2 key={i} className="prose-h">
                {block.h[lang]}
              </h2>
            ) : (
              <p key={i}>{block.p![lang]}</p>
            ),
          )}
        </div>
      </article>

      {others.length > 0 && (
        <NumberedRows
          lang={lang}
          title={lang === 'ar' ? 'المزيد من الرؤى' : 'More insights'}
          items={others.map((o) => ({ k: o.title[lang], v: o.excerpt[lang], path: `/blog/${o.slug}` }))}
        />
      )}

      <EnquiryStrip lang={lang} title={HOME.contact.title[lang]} note={HOME.contact.note[lang]} />
    </div>
  )
}
