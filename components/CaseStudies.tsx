'use client'

import { Gallery4 } from '@/components/ui/gallery4'

/* The cards show the whole description, since there is no page behind them to
   carry the rest. The result figures were always cut off on screen, and stay
   out until each client has confirmed them:
     Albina Alareeq  60% faster project reporting, 35% less administrative overhead
     Nabe Eldiyafa   4× social following, 3.2M+ monthly impressions, 28% more dine-in reservations
     KidiVerse       100% age-gated catalogue, 200K+ minutes streamed each month across MENA */
const caseStudies = [
  {
    id: '01',
    title: 'Albina Alareeq Contracting — Digital Transformation',
    description:
      'End-to-end digital transformation for Albina Alareeq Contracting & General Maintenance, Abu Dhabi — a brand-aligned corporate website plus a connected project-management portal unifying tender pipeline, site progress, HSE compliance, and manpower tracking across 12 active job sites.',
    image: '/case-studies/albina-alareeq.webp',
  },
  {
    id: '02',
    title: 'Nabe Eldiyafa Brand & Digital Ecosystem',
    description:
      'Full digital launch for a heritage Damascene restaurant in Abu Dhabi — brand identity refresh, a bilingual reservations website, and a 12-month social media programme with original photography and video in Arabic and English.',
    image: '/case-studies/nabe-eldiyafa.webp',
  },
  {
    id: '04',
    title: 'KidiVerse — Kids-Safe Streaming Platform',
    description:
      'A kids-first video streaming platform for a family media operator in Amman, Jordan — curated Arabic and English content, six layers of parental controls, screen-time governance, and child-friendly UX engineered to meet international child-safety standards.',
    image: '/case-studies/kidiverse.webp',
  },
]

export default function CaseStudies() {
  return (
    <Gallery4
      title="Case Studies"
      description="Transformations we've delivered."
      items={caseStudies}
    />
  )
}
