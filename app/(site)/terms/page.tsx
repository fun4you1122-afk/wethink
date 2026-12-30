import type { Metadata } from 'next'
import Link from 'next/link'
import LegalPage from '@/components/LegalPage'

export const metadata: Metadata = {
  title: 'Terms of Service | WeThink',
  description: 'The rules for using wethink.ae, and how they relate to the agreements we sign with clients.',
  alternates: { canonical: '/terms' },
  openGraph: {
    title: 'Terms of Service | WeThink',
    description: 'The rules for using wethink.ae.',
    url: '/terms',
    images: ['/opengraph-image.png'],
  },
}

export default function TermsPage() {
  return (
    <LegalPage
      path="/terms"
      title="Terms of"
      accent="Service"
      lead="The rules for using this website."
      updated="30 December 2026"
      inShort={[
        'This website shows what we do. It isn’t an offer or a contract.',
        'When we work together, the agreement we both sign comes first.',
        'Our name, logo, designs and texts belong to us. Please ask before you use them.',
      ]}
    >
      <h2>About this website</h2>
      <p>
        This website is run by WeThink Information Technology Consulting (“WeThink”, “we”), Abu Dhabi,
        United Arab Emirates. By using it, you accept these terms.
      </p>

      <h2>Information, not an offer</h2>
      <p>
        The website describes our services, plans and work. It is general information, not professional
        advice and not a binding offer. What we do for you, by when and at what price is agreed in a
        written quote or contract. If that says something different from this website, it comes first.
      </p>

      <h2>Our work, results and demos</h2>
      <p>
        Results from our projects show what was achieved there. They aren’t a promise for yours. The
        analytics demo and the screens in our animations use sample data.
      </p>

      <h2>The AI assistant</h2>
      <p>
        The assistant gives automatic answers from prepared texts. It can be wrong or out of date, so
        please confirm anything important with our team.
      </p>

      <h2>Using the website fairly</h2>
      <p>
        Please don’t try to break or overload the website, get into parts of it that aren’t public,
        present its content as your own, or use it for anything unlawful.
      </p>

      <h2>What belongs to whom</h2>
      <p>
        The WeThink name and logo, and the texts, designs and code of this website, belong to WeThink.
        The names, logos and pictures of our clients and partners belong to them. Photographs by others
        are listed under <Link href="/credits">Photo Credits</Link>.
      </p>
      <p>
        You’re welcome to share links to our pages and our company profile. For any other use, please
        ask us first.
      </p>

      <h2>Links to other websites</h2>
      <p>We link to websites that we don’t control, and we aren’t responsible for what they contain.</p>

      <h2>If something goes wrong</h2>
      <p>
        We work to keep the website correct and available, but we can’t promise that it always is. As far
        as the law allows, we aren’t liable for losses that come from relying on this website alone.
        Nothing here limits a responsibility that the law doesn’t let us limit.
      </p>

      <h2>Law</h2>
      <p>
        These terms follow the laws that apply in Abu Dhabi, United Arab Emirates. The courts of Abu
        Dhabi decide any dispute that we can’t settle together.
      </p>

      <h2>Changes and contact</h2>
      <p>
        When we change these terms, we change this page and the date at the top. For any question, write
        to <a href="mailto:info@wethink.ae">info@wethink.ae</a>.
      </p>
    </LegalPage>
  )
}
