import type { Metadata } from 'next'
import CompanyProfile from '@/components/pages/CompanyProfile'
import { pageMetadata } from '@/lib/metadata'
import { POSITIONING } from '@/content/company'

export const metadata: Metadata = pageMetadata('ar', '/company-profile', 'ملف الشركة', POSITIONING.ar)

export default function Page() {
  return <CompanyProfile lang="ar" />
}
