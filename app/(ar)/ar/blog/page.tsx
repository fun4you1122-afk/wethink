import type { Metadata } from 'next'
import Insights from '@/components/pages/Insights'
import { pageMetadata } from '@/lib/metadata'
import { POSITIONING } from '@/content/company'

export const metadata: Metadata = pageMetadata('ar', '/blog', 'رؤى', POSITIONING.ar)

export default function Page() {
  return <Insights lang="ar" />
}
