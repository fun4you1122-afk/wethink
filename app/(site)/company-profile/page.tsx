import type { Metadata } from 'next'
import CompanyProfile from '@/components/pages/CompanyProfile'
import { pageMetadata } from '@/lib/metadata'
import { POSITIONING } from '@/content/company'

export const metadata: Metadata = pageMetadata('en', '/company-profile', 'Company profile', POSITIONING.en)

export default function Page() {
  return <CompanyProfile lang="en" />
}
