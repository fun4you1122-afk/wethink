import type { Metadata } from 'next'
import WorkHub from '@/components/pages/WorkHub'
import { pageMetadata } from '@/lib/metadata'
import { POSITIONING } from '@/content/company'

export const metadata: Metadata = pageMetadata('ar', '/work', 'أعمالنا', POSITIONING.ar)

export default function Page() {
  return <WorkHub lang="ar" />
}
