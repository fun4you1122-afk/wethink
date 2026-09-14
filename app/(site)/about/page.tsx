import type { Metadata } from 'next'
import About from '@/components/pages/About'
import { pageMetadata } from '@/lib/metadata'
import { POSITIONING } from '@/content/company'

export const metadata: Metadata = pageMetadata('en', '/about', 'About', POSITIONING.en)

export default function Page() {
  return <About lang="en" />
}
