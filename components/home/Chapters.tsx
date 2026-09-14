import MediaSlot from '@/components/kit/MediaSlot'
import Reveal from '@/components/motion/Reveal'
import { HOME } from '@/content/home'
import { UI } from '@/content/ui'
import { toArabicDigits, type Lang } from '@/lib/i18n'

/** Four chapters of the work happening, each with its own picture. */
export default function Chapters({ lang }: { lang: Lang }) {
  return (
    <section className="section-y chapters">
      <div className="container-w">
        <p className="eyebrow">{UI.eyebrow.inTheRoom[lang]}</p>
        <h2 className="chapters-title">{HOME.chapters.title[lang]}</h2>

        <div className="chapters-list">
          {HOME.chapters.items.map((c, i) => {
            const n = String(i + 1).padStart(2, '0')
            return (
              <Reveal className="chapter" key={c.slot} delay={i * 70}>
                <div className="chapter-media">
                  <MediaSlot id={c.slot} lang={lang} ratio="3/2" sizes="(min-width:900px) 44vw, 100vw" />
                </div>
                <div className="chapter-copy">
                  <span className="chapter-n">{lang === 'ar' ? toArabicDigits(n) : n}</span>
                  <h3 className="chapter-k">{c.k[lang]}</h3>
                  <p className="muted chapter-v">{c.v[lang]}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
