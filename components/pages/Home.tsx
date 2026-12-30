import HomeHero from '@/components/HomeHero'
import TrustStrip from '@/components/home/TrustStrip'
import CaseRail from '@/components/home/CaseRail'
import Welcome from '@/components/Welcome'
import Stats from '@/components/Stats'
import FeatureBand from '@/components/home/FeatureBand'
import OrbitalServices from '@/components/OrbitalServices'
import ScrollPath from '@/components/ScrollPath'
import DepthScroll from '@/components/DepthScroll'
import HowWeWork from '@/components/HowWeWork'
import Magazine from '@/components/home/Magazine'
import InsightCards from '@/components/home/InsightCards'
import ContactStrip from '@/components/home/ContactStrip'
import type { Lang } from '@/lib/i18n'

/**
 * The home page: the components the company already had, in the order the
 * rebuild arrived at.
 *
 * The look is the one that was there before, because that is the one the
 * founder recognises as hers. What changed is the sequence and what each
 * section is allowed to claim: proof by name in the first scroll, honest
 * figures, and a way in at the end.
 */
export default function Home({ lang }: { lang: Lang }) {
  return (
    <>
      <HomeHero />
      <div className="newkit">
        <TrustStrip lang={lang} />
        <CaseRail lang={lang} />
      </div>
      <Welcome />
      <div className="newkit">
        <Stats />
        <FeatureBand lang={lang} />
      </div>
      <OrbitalServices />
      <ScrollPath className="mx-auto -mt-16 mb-2 h-[240px] max-w-[180px] sm:h-[320px]" />
      <DepthScroll />
      <HowWeWork />
      <div className="newkit">
        <Magazine lang={lang} />
        <InsightCards lang={lang} />
        <ContactStrip lang={lang} />
      </div>
    </>
  )
}
