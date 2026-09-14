import Rich from '@/components/kit/Rich'
import Link from 'next/link'
import Image from 'next/image'
import Button from '@/components/kit/Button'
import Reveal from '@/components/motion/Reveal'
import { POSTS } from '@/content/insights'
import { SERVICES, serviceShort } from '@/content/services'
import { HOME } from '@/content/home'
import { UI } from '@/content/ui'
import { href, type Lang } from '@/lib/i18n'

export default function InsightCards({ lang }: { lang: Lang }) {
  const fmt = new Intl.DateTimeFormat(lang === 'ar' ? 'ar-AE' : 'en-GB', {
    year: 'numeric',
    month: 'long',
  })
  return (
    <section className="section-y insights">
      <div className="container-w">
        <div className="insights-head">
          <div>
            <p className="eyebrow">{UI.eyebrow.latestThinking[lang]}</p>
            <h2 className="insights-title"><Rich text={HOME.insights.title[lang]} /></h2>
          </div>
          <Button href={href('/blog', lang)} variant="arrow">
            {UI.allInsights[lang]}
          </Button>
        </div>

        <div className="insights-grid">
          {POSTS.slice(0, 3).map((p, i) => {
            const line = SERVICES.find((s) => s.id === p.line)
            return (
              <Reveal className="post" key={p.slug} delay={i * 80}>
                <Link href={href(`/blog/${p.slug}`, lang)} className="post-link">
                  <span className="post-media">
                    {p.image ? (
                      <Image src={p.image} alt="" fill sizes="(min-width:900px) 360px, 100vw" className="slot-img" />
                    ) : (
                      <span className="post-empty" aria-hidden="true" />
                    )}
                  </span>
                  <span className="post-meta">
                    <time dateTime={p.date}>{fmt.format(new Date(p.date))}</time>
                    {line && <span className="post-line">{serviceShort(line, lang)}</span>}
                  </span>
                  <span className="post-title">{p.title[lang]}</span>
                  <span className="post-excerpt muted">{p.excerpt[lang]}</span>
                </Link>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
