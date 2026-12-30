import Rich from '@/components/kit/Rich'
import MediaSlot from '@/components/kit/MediaSlot'
import Reveal from '@/components/motion/Reveal'
import { HOME } from '@/content/home'
import { UI } from '@/content/ui'
import { toArabicDigits, type Lang } from '@/lib/i18n'

/**
 * The work happening, at full width.
 *
 * These are the strongest photographs the company has, so they run edge to
 * edge at the height of the window with the line set over them, rather than
 * sitting in a frame beside a paragraph. A scrim carries the type; the page
 * around them stays paper.
 */
export default function Chapters({ lang }: { lang: Lang }) {
  return (
    <section className="chapters">
      <div className="container-w chapters-head">
        <p className="eyebrow">{UI.eyebrow.inTheRoom[lang]}</p>
        <h2 className="chapters-title"><Rich text={HOME.chapters.title[lang]} /></h2>
      </div>

      {HOME.chapters.items.map((c, i) => {
        const n = String(i + 1).padStart(2, '0')
        return (
          <div className="band" key={c.slot}>
            <div className="band-media">
              <MediaSlot id={c.slot} lang={lang} ratio="16/9" sizes="100vw" rounded={false} />
            </div>
            <div className="band-scrim" aria-hidden="true" />
            <Reveal className="band-copy container-w" y={18}>
              <span className="band-n">{lang === 'ar' ? toArabicDigits(n) : n}</span>
              <h3 className="band-k">{c.k[lang]}</h3>
              <p className="band-v">{c.v[lang]}</p>
            </Reveal>
          </div>
        )
      })}
    </section>
  )
}
