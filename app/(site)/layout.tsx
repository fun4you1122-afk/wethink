import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import LandOnSection from '@/components/LandOnSection'

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <LandOnSection />
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  )
}
