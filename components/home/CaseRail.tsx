import Rich from '@/components/kit/Rich'
import Image from 'next/image'
import Link from 'next/link'
import Reveal from '@/components/motion/Reveal'
import { WORK } from '@/content/work'
import { SERVICES, serviceShort } from '@/content/services'
import { HOME } from '@/content/home'
import { UI } from '@/content/ui'
import { href, type Lang } from '@/lib/i18n'

/** Named work, in a rail that runs off the edge of the container. */
export default function CaseRail({ lang }: { lang: Lang }) {
  return (
    <section className="section-y rail-sec">
      <span className="bloom bloom-warm" aria-hidden="true" />
      <div className="container-w rail-head on-bloom">
        <div>
          <p className="eyebrow">{UI.eyebrow.featuredWork[lang]}</p>
          <h2 className="rail-title"><Rich text={HOME.work.title[lang]} /></h2>
        </div>
        <p className="lead muted rail-note">{HOME.work.note[lang]}</p>
      </div>

      <div className="rail-scroll">
        <div className="rail-track container-w">
          {WORK.map((c, i) => (
            <Reveal className="case" key={c.slug} delay={i * 80}>
              <Link href={href(`/work/${c.slug}`, lang)} className="case-link">
                <span className="case-media">
                  {c.image ? (
                    <Image src={c.image} alt="" fill sizes="(min-width:900px) 380px, 80vw" className="slot-img" />
                  ) : (
                    <span className="case-empty" aria-hidden="true" />
                  )}
                </span>
                <span className="case-client">{c.client[lang]}</span>
                <span className="case-name">{c.title[lang]}</span>
                <span className="case-lines">
                  {c.lines
                    .map((id) => SERVICES.find((s) => s.id === id))
                    .filter(Boolean)
                    .map((s) => serviceShort(s!, lang))
                    .join(' · ')}
                </span>
                <span className="case-more">{UI.readTheCase[lang]}</span>
              </Link>
            </Reveal>
          ))}
          <Reveal className="case case-all" delay={WORK.length * 80}>
            <Link href={href('/work', lang)} className="case-link case-all-link">
              <span className="case-all-label">{UI.allWork[lang]}</span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
