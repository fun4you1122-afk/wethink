import Image from 'next/image'
import { type Lang } from '@/lib/i18n'
import { UI } from '@/content/ui'
import { slot as findSlot, type Ratio, type Slot } from '@/content/media'
import WMark from './WMark'

/**
 * A picture, or the space a picture will occupy.
 *
 * Every image on the site comes through here by slot id. A slot with no
 * file renders the brand placeholder at the same aspect ratio, so the
 * page is already laid out correctly and the founder's photograph drops
 * in later without moving anything.
 */
export default function MediaSlot({
  id,
  lang,
  ratio,
  sizes = '100vw',
  priority = false,
  className = '',
  rounded = true,
  cover = true,
}: {
  id: string
  lang: Lang
  ratio?: Ratio
  sizes?: string
  priority?: boolean
  className?: string
  rounded?: boolean
  cover?: boolean
}) {
  const s: Slot | undefined = findSlot(id)
  const r = ratio ?? s?.ratio ?? '3/2'
  const style = { aspectRatio: r.replace('/', ' / ') }
  const box = `slot ${rounded ? 'slot-round' : ''} ${className}`.trim()

  /* a film that has a poster shows the poster until the film arrives */
  const src = s?.src ?? s?.poster

  if (!src) {
    return (
      <div className={`${box} slot-empty`} style={style} data-slot={id}>
        <WMark size={40} />
        <span className="slot-label">
          {s?.kind === 'film' ? UI.slot.film[lang] : UI.slot.photo[lang]}
          <b>{id}</b>
        </span>
      </div>
    )
  }

  return (
    <div className={box} style={style} data-slot={id}>
      <Image
        src={src}
        alt={s?.alt ? s.alt[lang] : ''}
        fill
        sizes={sizes}
        priority={priority}
        className={cover ? 'slot-img' : 'slot-img slot-contain'}
      />
    </div>
  )
}
