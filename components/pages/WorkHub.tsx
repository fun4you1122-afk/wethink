import Image from 'next/image'
import Link from 'next/link'
import { PageBanner, EnquiryStrip } from '@/components/kit/blocks'
import Reveal from '@/components/motion/Reveal'
import { CLIENT_MARKS, WORK } from '@/content/work'
import { SERVICES, serviceShort } from '@/content/services'
import { HOME } from '@/content/home'
import { UI } from '@/content/ui'
import { href, plain, type Lang } from '@/lib/i18n'

export default function WorkHub({ lang }: { lang: Lang }) {
  return (
    <div className="newkit">
      <PageBanner
        lang={lang}
        eyebrow={UI.eyebrow.featuredWork[lang]}
        title={HOME.work.title[lang]}
        intro={HOME.work.note[lang]}
      />

      <section className="section-y">
        <div className="container-w work-grid">
          {WORK.map((c, i) => (
            <Reveal className="work-card" key={c.slug} delay={i * 70}>
              <Link href={href(`/work/${c.slug}`, lang)} className="work-link">
                <span className="work-media">
                  {c.image ? (
                    <Image src={c.image} alt="" fill sizes="(min-width:900px) 46vw, 100vw" className="slot-img" />
                  ) : (
                    <span className="case-empty" aria-hidden="true" />
                  )}
                </span>
                <span className="case-client">{c.client[lang]}</span>
                <span className="work-name">{c.title[lang]}</span>
                <span className="work-sum muted">{c.summary[lang]}</span>
                <span className="case-lines">
                  {c.lines
                    .map((id) => SERVICES.find((s) => s.id === id))
                    .filter(Boolean)
                    .map((s) => serviceShort(s!, lang))
                    .join(' · ')}
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-y wall">
        <div className="container-w">
          <p className="eyebrow">{UI.eyebrow.clients[lang]}</p>
          <ul className="wall-grid">
            {CLIENT_MARKS.map((m) => (
              <li key={m.logo}>
                <Image src={m.logo} alt={m.name[lang]} width={200} height={120} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <EnquiryStrip lang={lang} title={plain(HOME.contact.title[lang])} note={HOME.contact.note[lang]} />
    </div>
  )
}
