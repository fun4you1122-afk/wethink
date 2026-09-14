import { PageBanner, NumberedRows, EnquiryStrip } from '@/components/kit/blocks'
import { SERVICES, serviceTitle, serviceSummary } from '@/content/services'
import { HOME } from '@/content/home'
import { UI } from '@/content/ui'
import { plain, type Lang } from '@/lib/i18n'

export default function ServicesHub({ lang }: { lang: Lang }) {
  return (
    <div className="newkit">
      <PageBanner
        lang={lang}
        eyebrow={UI.eyebrow.whatWeDo[lang]}
        title={HOME.services.title[lang]}
        intro={HOME.services.note[lang]}
      />
      <NumberedRows
        lang={lang}
        items={SERVICES.map((s) => ({
          k: serviceTitle(s, lang),
          v: serviceSummary(s, lang),
          path: `/services/${s.slug}`,
        }))}
      />
      <EnquiryStrip
        lang={lang}
        title={plain(HOME.contact.title[lang])}
        note={HOME.contact.note[lang]}
      />
    </div>
  )
}
