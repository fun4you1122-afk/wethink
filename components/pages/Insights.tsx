import { PageBanner, EnquiryStrip } from '@/components/kit/blocks'
import InsightCards from '@/components/home/InsightCards'
import { HOME } from '@/content/home'
import { UI } from '@/content/ui'
import { plain, type Lang } from '@/lib/i18n'

export default function Insights({ lang }: { lang: Lang }) {
  return (
    <div className="newkit">
      <PageBanner
        lang={lang}
        eyebrow={UI.eyebrow.latestThinking[lang]}
        title={lang === 'ar' ? 'رؤى' : 'Insights'}
        intro={
          lang === 'ar'
            ? 'ما نتعلّمه من المشاريع التي ننفّذها، مكتوباً كما نشرحه لعملائنا.'
            : 'What we learn from the work, written the way we would explain it to a client.'
        }
      />
      <InsightCards lang={lang} />
      <EnquiryStrip lang={lang} title={plain(HOME.contact.title[lang])} note={HOME.contact.note[lang]} />
    </div>
  )
}
