import type { Metadata } from 'next'
import ServiceDetail from '@/components/pages/ServiceDetail'
import { SERVICES, serviceBySlug, serviceSummary, serviceTitle } from '@/content/services'
import { pageMetadata } from '@/lib/metadata'

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const s = serviceBySlug(params.slug)
  if (!s) return {}
  return pageMetadata('ar', `/services/${s.slug}`, serviceTitle(s, 'ar'), serviceSummary(s, 'ar'))
}

export default function Page({ params }: { params: { slug: string } }) {
  return <ServiceDetail lang="ar" slug={params.slug} />
}
