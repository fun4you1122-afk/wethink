import type { Metadata } from 'next'
import DocumentPage from '@/components/pages/Document'
import { PRIVACY } from '@/content/legal'
import { pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata('en', '/privacy', 'Privacy', PRIVACY.title.en)

export default function Page() {
  return <DocumentPage lang="en" doc={PRIVACY} />
}
