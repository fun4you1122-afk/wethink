import { notFound } from 'next/navigation'
import { PageBanner, BannerImage, Outcome, EnquiryStrip, NumberedRows } from '@/components/kit/blocks'
import { WORK } from '@/content/work'
import { SERVICES, serviceShort } from '@/content/services'
import { HOME } from '@/content/home'
import { UI } from '@/content/ui'
import { plain, type Lang } from '@/lib/i18n'

export default function CaseStudy({ lang, slug }: { lang: Lang; slug: string }) {
  const c = WORK.find((w) => w.slug === slug)
  if (!c) notFound()

  const lines = c.lines.map((id) => SERVICES.find((s) => s.id === id)).filter(Boolean)
  const others = WORK.filter((w) => w.slug !== slug)

  const facts = [
    { k: lang === 'ar' ? 'العميل' : 'Client', v: c.client[lang] },
    { k: lang === 'ar' ? 'خطوط العمل' : 'Lines', v: lines.map((s) => serviceShort(s!, lang)).join(' · ') },
    { k: lang === 'ar' ? 'المكان' : 'Place', v: c.place[lang] },
    { k: lang === 'ar' ? 'السنة' : 'Year', v: c.year },
  ]

  return (
    <div className="newkit">
      <PageBanner
        lang={lang}
        crumb={{ label: UI.allWork[lang], path: '/work' }}
        eyebrow={c.client[lang]}
        title={c.title[lang]}
        intro={c.summary[lang]}
      />
      {c.image ? (
        <div className="banner-image container-w">
          {/* the case hero is a real photograph, so it is used directly */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={c.image} alt="" className="case-hero" />
        </div>
      ) : (
        <BannerImage lang={lang} slot="E1" ratio="16/9" />
      )}

      <section className="facts">
        <div className="container-w facts-grid">
          {facts.map((f) => (
            <div key={f.k}>
              <dt>{f.k}</dt>
              <dd>{f.v}</dd>
            </div>
          ))}
        </div>
      </section>

      <section className="section-y">
        <div className="container-w two-col">
          <h2 className="two-col-title">{lang === 'ar' ? 'ما الذي بنيناه' : 'What we built'}</h2>
          <div className="two-col-body">
            <p>{c.summary[lang]}</p>
            {c.outcomes.length > 0 ? (
              c.outcomes.map((o) => <Outcome key={o.label.en} label={o.label[lang]} value={o.value} />)
            ) : (
              <p className="muted">
                {lang === 'ar'
                  ? 'الأرقام تُنشر بعد اعتماد العميل لها.'
                  : 'Figures are published once the client has confirmed them.'}
              </p>
            )}
          </div>
        </div>
      </section>

      {others.length > 0 && (
        <NumberedRows
          lang={lang}
          title={lang === 'ar' ? 'أعمال أخرى' : 'More work'}
          items={others.map((w) => ({
            k: w.title[lang],
            v: `${w.client[lang]} · ${w.place[lang]}`,
            path: `/work/${w.slug}`,
          }))}
        />
      )}

      <EnquiryStrip lang={lang} title={plain(HOME.contact.title[lang])} note={HOME.contact.note[lang]} />
    </div>
  )
}
