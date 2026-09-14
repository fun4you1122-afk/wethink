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
  return pageMetadata('ar', `/work/${w.slug}`, w.title['ar'], w.summary['ar'])
}

export default function Page({ params }: { params: { slug: string } }) {
  return <CaseStudy lang="ar" slug={params.slug} />
}
