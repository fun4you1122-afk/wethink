import type { Metadata } from 'next'
import WorkHub from '@/components/pages/WorkHub'
import { pageMetadata } from '@/lib/metadata'
import { POSITIONING } from '@/content/company'

export const metadata: Metadata = pageMetadata('en', '/work', 'Work', POSITIONING.en)

export default function Page() {
  return <WorkHub lang="en" />
}
