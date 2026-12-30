import type { Metadata } from 'next'
import Insights from '@/components/pages/Insights'
import { pageMetadata } from '@/lib/metadata'
import { POSITIONING } from '@/content/company'

export const metadata: Metadata = pageMetadata('en', '/blog', 'Insights', POSITIONING.en)

export default function Page() {
  return <Insights lang="en" />
}
