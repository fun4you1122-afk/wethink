import Image from 'next/image'
import { PageBanner, BannerImage, NumberedRows, EnquiryStrip, Chips } from '@/components/kit/blocks'
import Reveal from '@/components/motion/Reveal'
import { COMPANY, CREDENTIALS, POSITIONING, TEAM } from '@/content/company'
import { HOME } from '@/content/home'
import { UI } from '@/content/ui'
import { EVENTS } from '@/content/events'
import { plain, type Lang } from '@/lib/i18n'

const VALUES: Record<Lang, string[]> = {
  en: ['Practical innovation', 'Clear thinking', 'Real value', 'Trust', 'Quality', 'Responsibility'],
  ar: ['ابتكار عملي', 'وضوح في التفكير', 'قيمة حقيقية', 'ثقة', 'جودة', 'مسؤولية'],
}

export default function About({ lang }: { lang: Lang }) {
  return (
    <div className="newkit">
      <PageBanner
        lang={lang}
        eyebrow={UI.eyebrow.whoWeAre[lang]}
        title={HOME.whoWeAre.statement[lang]}
        intro={POSITIONING[lang]}
      />
      <BannerImage lang={lang} slot="P1" ratio="16/9" />

      <section className="section-y">
        <div className="container-w two-col">
          <h2 className="two-col-title">{lang === 'ar' ? 'من نحن' : 'Who we are'}</h2>
          <div className="two-col-body">
            <p>{HOME.whoWeAre.body[lang]}</p>
            <p>{CREDENTIALS.lead[lang]}</p>
            <p className="muted">{CREDENTIALS.sub[lang]}</p>
            <Chips label={lang === 'ar' ? 'قيمنا' : 'What we believe'} items={VALUES[lang]} />
          </div>
        </div>
      </section>

      <NumberedRows
        lang={lang}
        eyebrow={lang === 'ar' ? 'طريقتنا' : 'How we work'}
        title={HOME.chapters.title[lang]}
        items={HOME.chapters.items.map((c) => ({ k: c.k[lang], v: c.v[lang] }))}
      />

      <section className="section-y team-sec">
        <div className="container-w">
          <p className="eyebrow">{lang === 'ar' ? 'الفريق' : 'The team'}</p>
          <div className="team-grid">
            {TEAM.map((p, i) => (
              <Reveal className="team-card" key={p.id} delay={i * 80}>
                <div className="team-photo">
                  <Image src={p.photo} alt={p.name[lang]} fill sizes="(min-width:900px) 44vw, 100vw" className="slot-img" />
                </div>
                <h3 className="team-name">{p.name[lang]}</h3>
                <p className="team-role">{p.role[lang]}</p>
                <p className="muted team-bio">{p.bio[lang]}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {EVENTS.length > 0 && (
        <NumberedRows
          lang={lang}
          eyebrow={UI.eyebrow.whereYouFindUs[lang]}
          title={HOME.magazine.title[lang]}
          items={EVENTS.map((e) => ({
            k: e.name[lang],
            v: `${e.venue[lang]} · ${e.role[lang]}`,
            path: e.href,
          }))}
        />
      )}

      <EnquiryStrip lang={lang} title={plain(HOME.contact.title[lang])} note={HOME.contact.note[lang]} />
    </div>
  )
}
