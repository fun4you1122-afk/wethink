import { PageBanner, NumberedRows, EnquiryStrip, Chips, Outcome } from '@/components/kit/blocks'
import Button from '@/components/kit/Button'
import Reveal from '@/components/motion/Reveal'
import { CrmMockup, ErpMockup, ReportMockup } from '@/components/profile/Mockups'
import { COMPANY, CREDENTIALS, FIGURES, POSITIONING } from '@/content/company'
import { SERVICES, serviceSummary, serviceTitle } from '@/content/services'
import { HOME } from '@/content/home'
import { UI } from '@/content/ui'
import { toArabicDigits, type Lang } from '@/lib/i18n'

/**
 * The company profile as a page.
 *
 * The PDF is the artefact people are handed and the printed QR codes point
 * at it, so the page's job is to say the same thing in less time and put
 * the download one click away.
 */
export default function CompanyProfile({ lang }: { lang: Lang }) {
  return (
    <div className="newkit">
      <PageBanner
        lang={lang}
        eyebrow={UI.eyebrow.companyProfile[lang]}
        title={
          lang === 'ar' ? 'نبني أعمالاً أذكى وأكثر كفاءة' : 'Building smarter, more efficient businesses'
        }
        intro={POSITIONING[lang]}
      />

      <section className="cp-top">
        <div className="container-w cp-top-grid">
          <div className="hero-creds">
            <p className="hero-creds-line">{CREDENTIALS.lead[lang]}</p>
            <p className="hero-creds-sub muted">{CREDENTIALS.sub[lang]}</p>
          </div>
          <div className="cp-actions">
            <Button href={COMPANY.profilePdfDownload}>{UI.downloadProfile[lang]}</Button>
            <Button href={COMPANY.profilePdf} variant="outline" external>
              {lang === 'ar' ? 'عرض في المتصفّح' : 'View in the browser'}
            </Button>
          </div>
        </div>
      </section>

      <section className="section-y numbers">
        <div className="container-w">
          {FIGURES.map((f, i) => (
            <Reveal className="num-row" key={f.value} delay={i * 80}>
              <span className="num-value">{lang === 'ar' ? toArabicDigits(f.value) : f.value}</span>
              <span className="num-text">
                <b>{f.label[lang]}</b>
                <span className="muted">{f.note[lang]}</span>
              </span>
            </Reveal>
          ))}
        </div>
      </section>

      <NumberedRows
        lang={lang}
        eyebrow={UI.eyebrow.whatWeDo[lang]}
        title={HOME.services.title[lang]}
        items={SERVICES.map((s) => ({
          k: serviceTitle(s, lang),
          v: serviceSummary(s, lang),
          path: `/services/${s.slug}`,
        }))}
      />

      <section className="section-y cp-systems">
        <div className="container-w">
          <p className="eyebrow">{lang === 'ar' ? 'أنظمة نبنيها' : 'Systems we build'}</p>
          <h2 className="rows-title">{lang === 'ar' ? 'إدارة العملاء وتخطيط الموارد' : 'CRM and ERP'}</h2>
          <p className="lead muted cp-systems-note">
            {lang === 'ar'
              ? 'النظامان اللذان يطلبهما العملاء بالاسم، مبنيان ليناسبا طريقة عملهم الحالية.'
              : 'The two clients ask for by name, built to fit how they already work.'}
          </p>
          <div className="cp-screens">
            <div className="cp-screen">
              <CrmMockup />
            </div>
            <div className="cp-screen">
              <ErpMockup />
            </div>
            <div className="cp-screen cp-screen-wide">
              <ReportMockup />
            </div>
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-w two-col">
          <h2 className="two-col-title">{lang === 'ar' ? 'كيف نعمل' : 'How we work'}</h2>
          <div className="two-col-body">
            {HOME.chapters.items.map((c) => (
              <Outcome key={c.slot} label={c.k[lang]} value={c.v[lang]} />
            ))}
            <Chips
              label={lang === 'ar' ? 'قيمنا' : 'What we believe'}
              items={
                lang === 'ar'
                  ? ['ابتكار عملي', 'وضوح في التفكير', 'قيمة حقيقية', 'ثقة', 'جودة', 'مسؤولية']
                  : ['Practical innovation', 'Clear thinking', 'Real value', 'Trust', 'Quality', 'Responsibility']
              }
            />
          </div>
        </div>
      </section>

      <EnquiryStrip lang={lang} title={COMPANY.line[lang]} note={HOME.contact.note[lang]} />
    </div>
  )
}
