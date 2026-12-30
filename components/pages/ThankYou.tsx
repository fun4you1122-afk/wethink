import { PageBanner } from '@/components/kit/blocks'
import Button from '@/components/kit/Button'
import { COMPANY } from '@/content/company'
import { UI } from '@/content/ui'
import { href, type Lang } from '@/lib/i18n'

export default function ThankYou({ lang }: { lang: Lang }) {
  return (
    <div className="newkit">
      <PageBanner
        lang={lang}
        title={lang === 'ar' ? 'وصلتنا رسالتك' : 'Your message is with us'}
        intro={
          lang === 'ar'
            ? 'نردّ خلال يوم عمل واحد. إن كان الأمر عاجلاً، راسلنا على واتساب.'
            : 'We answer within one working day. If it is urgent, message us on WhatsApp.'
        }
      />
      <section className="section-y">
        <div className="container-w nf">
          <div className="nf-links">
            <Button href={COMPANY.whatsapp} external>
              WhatsApp
            </Button>
            <Button href={COMPANY.profilePdfDownload} variant="outline">
              {UI.downloadProfile[lang]}
            </Button>
            <Button href={href('/work', lang)} variant="outline">
              {UI.allWork[lang]}
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
