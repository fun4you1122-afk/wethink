import Hero from '@/components/home/Hero'
import TrustStrip from '@/components/home/TrustStrip'
import CaseRail from '@/components/home/CaseRail'
import WordMarquee from '@/components/home/WordMarquee'
import WhoWeAre from '@/components/home/WhoWeAre'
import ProofNumbers from '@/components/home/ProofNumbers'
import FeatureBand from '@/components/home/FeatureBand'
import ServiceSplit from '@/components/home/ServiceSplit'
import Chapters from '@/components/home/Chapters'
import ContactStrip from '@/components/home/ContactStrip'
import { COMPANY } from '@/content/company'
import type { Lang } from '@/lib/i18n'

/**
 * The home page reads in one order in both languages: arrive, prove,
 * show the work, say who we are, count what we can count, tell the
 * fullest story, lay out the five lines, show the work happening, and
 * open a way in.
 */
export default function Home({ lang }: { lang: Lang }) {
  return (
    <>
      <Hero lang={lang} />
      <TrustStrip lang={lang} />
      <CaseRail lang={lang} />
      <WordMarquee text={COMPANY.slogan[lang]} lang={lang} />
      <WhoWeAre lang={lang} />
      <ProofNumbers lang={lang} />
      <FeatureBand lang={lang} />
      <ServiceSplit lang={lang} />
      <Chapters lang={lang} />
      <ContactStrip lang={lang} />
    </>
  )
}
