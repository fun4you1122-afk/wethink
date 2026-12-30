import { notFound } from 'next/navigation'
import { PageBanner, BannerImage, Chips, Outcome, EnquiryStrip, NumberedRows } from '@/components/kit/blocks'
import {
  SERVICES,
  serviceBySlug,
  serviceCovers,
  serviceSummary,
  serviceTitle,
} from '@/content/services'
import { WORK } from '@/content/work'
import { UI } from '@/content/ui'
import { HOME } from '@/content/home'
import { plain, type Lang } from '@/lib/i18n'

export default function ServiceDetail({ lang, slug }: { lang: Lang; slug: string }) {
  const s = serviceBySlug(slug)
  if (!s) notFound()

  const related = WORK.filter((w) => w.lines.includes(s.id))

  return (
    <div className="newkit">
      <PageBanner
        lang={lang}
        crumb={{ label: UI.eyebrow.whatWeDo[lang], path: '/services' }}
        eyebrow={`${lang === 'ar' ? 'خدمة' : 'Service'} 0${s.id}`}
        title={serviceTitle(s, lang)}
        intro={s.proposition[lang]}
      />
      <BannerImage lang={lang} slot={s.slot} />

      <section className="section-y">
        <div className="container-w two-col">
          <h2 className="two-col-title">{lang === 'ar' ? 'ما يشمله' : 'What this line covers'}</h2>
          <div className="two-col-body">
            <p>{serviceSummary(s, lang)}</p>
            <Chips items={serviceCovers(s, lang)} />
            <Outcome label={lang === 'ar' ? 'النتيجة' : 'Outcome'} value={s.outcome[lang]} />
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <NumberedRows
          lang={lang}
          eyebrow={UI.eyebrow.featuredWork[lang]}
          title={lang === 'ar' ? 'أعمال من هذا الخط' : 'Work from this line'}
          items={related.map((w) => ({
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

export function serviceSlugs() {
  return SERVICES.map((s) => ({ slug: s.slug }))
}
