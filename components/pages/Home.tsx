import Hero from '@/components/home/Hero'
import TrustStrip from '@/components/home/TrustStrip'
import CaseRail from '@/components/home/CaseRail'
import WordMarquee from '@/components/home/WordMarquee'
import WhoWeAre from '@/components/home/WhoWeAre'
import ProofNumbers from '@/components/home/ProofNumbers'
import FeatureBand from '@/components/home/FeatureBand'
import ServiceSplit from '@/components/home/ServiceSplit'
import Chapters from '@/components/home/Chapters'
import DepthChapter from '@/components/home/DepthChapter'
import Magazine from '@/components/home/Magazine'
import InsightCards from '@/components/home/InsightCards'
import FilmManifesto from '@/components/home/FilmManifesto'
import ContactStrip from '@/components/home/ContactStrip'
import { COMPANY } from '@/content/company'
import type { Lang } from '@/lib/i18n'

/**
 * The home page reads in one order in both languages: arrive, prove, show
 * the work, say who we are, count what we can count, tell the fullest
 * story, lay out the five lines, say how we think, show the work
 * happening, show where we have been, share what we are thinking about,
 * and open a way in.
 *
 * No two pinned scenes sit next to each other: the free-scrolling chapters
 * separate the depth chapter from the magazine.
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
      <DepthChapter lang={lang} />
      <Chapters lang={lang} />
      <Magazine lang={lang} />
      <InsightCards lang={lang} />
      <FilmManifesto lang={lang} />
      <ContactStrip lang={lang} />
    </>
  )
}
