import { PageBanner } from '@/components/kit/blocks'
import type { Lang } from '@/lib/i18n'

export type Doc = {
  title: { en: string; ar: string }
  intro?: { en: string; ar: string }
  updated: string
  body: { h?: { en: string; ar: string }; p?: { en: string; ar: string } }[]
}

/** The plain prose pages: privacy, terms, cookies, credits. */
export default function DocumentPage({ lang, doc }: { lang: Lang; doc: Doc }) {
  const fmt = new Intl.DateTimeFormat(lang === 'ar' ? 'ar-AE' : 'en-GB', {
    year: 'numeric',
    month: 'long',
  })
  return (
    <div className="newkit">
      <PageBanner lang={lang} title={doc.title[lang]} intro={doc.intro?.[lang]} />
      <section className="section-y">
        <div className="container-w prose">
          <p className="prose-meta">
            {lang === 'ar' ? 'آخر تحديث ' : 'Last updated '}
            {fmt.format(new Date(doc.updated))}
          </p>
          {doc.body.map((block, i) =>
            block.h ? (
              <h2 key={i} className="prose-h">
                {block.h[lang]}
              </h2>
            ) : (
              <p key={i}>{block.p![lang]}</p>
            ),
          )}
        </div>
      </section>
    </div>
  )
}
