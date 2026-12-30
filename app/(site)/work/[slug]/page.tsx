import type { Metadata } from 'next'
import CaseStudy from '@/components/pages/CaseStudy'
import { WORK } from '@/content/work'
import { pageMetadata } from '@/lib/metadata'

export function generateStaticParams() {
  return WORK.map((w) => ({ slug: w.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const w = WORK.find((x) => x.slug === params.slug)
  if (!w) return {}
  return pageMetadata('en', `/work/${w.slug}`, w.title['en'], w.summary['en'])
}

export default function Page({ params }: { params: { slug: string } }) {
  return <CaseStudy lang="en" slug={params.slug} />
}
