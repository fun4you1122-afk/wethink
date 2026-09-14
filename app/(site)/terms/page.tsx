import type { Metadata } from 'next'
import DocumentPage from '@/components/pages/Document'
import { TERMS } from '@/content/legal'
import { pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata('en', '/terms', 'Terms', TERMS.title.en)

export default function Page() {
  return <DocumentPage lang="en" doc={TERMS} />
}
