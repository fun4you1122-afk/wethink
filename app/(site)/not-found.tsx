import Link from 'next/link'
import WMark from '@/components/kit/WMark'
import Button from '@/components/kit/Button'

export default function NotFound() {
  return (
    <section className="section-y">
      <div className="container-w nf">
        <WMark size={54} />
        <h1 className="nf-title">This page is not here.</h1>
        <p className="lead muted">
          It may have moved, or the link may be older than the site. These three are where most
          people are going.
        </p>
        <div className="nf-links">
          <Button href="/work">Our work</Button>
          <Button href="/services" variant="outline">
            What we do
          </Button>
          <Button href="/contact" variant="outline">
            Talk to us
          </Button>
        </div>
      </div>
    </section>
  )
}
