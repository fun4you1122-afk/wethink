import type { Metadata } from 'next'
import Article from '@/components/pages/Article'
import { POSTS } from '@/content/insights'
import { pageMetadata } from '@/lib/metadata'

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = POSTS.find((x) => x.slug === params.slug)
  if (!p) return {}
  return pageMetadata('en', `/blog/${p.slug}`, p.title['en'], p.excerpt['en'])
}

export default function Page({ params }: { params: { slug: string } }) {
  return <Article lang="en" slug={params.slug} />
}
