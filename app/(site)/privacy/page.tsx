import type { Metadata } from 'next'
import Link from 'next/link'
import LegalPage from '@/components/LegalPage'

export const metadata: Metadata = {
  title: 'Privacy Policy | WeThink',
  description:
    'What WeThink does with your details when you use wethink.ae or write to us, and the rights you have.',
  alternates: { canonical: '/privacy' },
  openGraph: {
    title: 'Privacy Policy | WeThink',
    description: 'What we do with your details when you use wethink.ae or write to us.',
    url: '/privacy',
    images: ['/opengraph-image.png'],
  },
}

/* This page states what the website does today. Update it with any change to a
   form, a tool that measures visits, or a service the pages load from. */
export default function PrivacyPage() {
  return (
    <LegalPage
      path="/privacy"
      title="Privacy"
      accent="Policy"
      lead="What we do with your details when you use this website or write to us."
      updated="30 December 2026"
      inShort={[
        'We use your details to answer you and to do the work you ask for. We don’t sell them.',
        'The contact form and the early access box open WhatsApp or your email. Nothing reaches us until you press send there.',
        'This website sets no cookies and has no advertising or visitor tracking.',
      ]}
    >
      <h2>Who we are</h2>
      <p>
        This website is run by WeThink Information Technology Consulting (“WeThink”, “we”), Pixel, Al
        Reem Island, Abu Dhabi, United Arab Emirates. We decide how the details you give us are used,
        and we are responsible for them.
      </p>
      <p>
        For any question about your details, write to <a href="mailto:info@wethink.ae">info@wethink.ae</a>{' '}
        or call <a href="tel:+971503125078">+971&nbsp;50&nbsp;312&nbsp;5078</a>.
      </p>

      <h2>What we receive</h2>
      <ul>
        <li>
          <strong>Your enquiry.</strong> The contact form asks for your name, your email address and
          your message and, if you like, your phone number and the service you need. The “Get Early
          Access” box on our Services page asks for your email address. Both open WhatsApp with your
          message already written, or your email if you prefer. The box at the top of the home page
          opens WhatsApp too. We receive your message only when you press send there.
        </li>
        <li>
          <strong>Your messages and calls.</strong> When you contact us by WhatsApp, email, phone or
          social media, we receive your contact details and what you tell us.
        </li>
        <li>
          <strong>Event registrations.</strong> Some event pages have a registration form. It asks for
          your name, position, organisation, phone number and email address, and goes through Google
          Forms to the organisers of that event.
        </li>
        <li>
          <strong>Technical details.</strong> Every website needs a few to work, such as your IP
          address, your type of browser and the page you asked for. Vercel, the company that hosts this
          website, handles them to deliver the pages and keep them secure.
        </li>
      </ul>
      <p>
        The AI assistant and the analytics demo work inside your browser. What you type there isn’t sent
        to us or to anyone else.
      </p>

      <h2>What we use it for</h2>
      <ul>
        <li>To answer you and prepare quotes.</li>
        <li>To tell you when our analytics platform launches, if you asked for early access.</li>
        <li>To do the work you ask us for, and to keep proper records of it.</li>
        <li>To manage the guest list of an event you register for.</li>
        <li>To meet our legal duties.</li>
      </ul>
      <p>
        We do this because you asked us to or agreed to it, because we have a contract with you, or
        because the law requires it. We don’t sell your details, and we send news about WeThink only to
        people who have agreed to receive it.
      </p>

      <h2>Who else handles it</h2>
      <p>We share your details only with:</p>
      <ul>
        <li>
          the services we use to talk to you and to run this website: WhatsApp, our email provider,
          Google Forms and Vercel. Some of them keep data outside the United Arab Emirates;
        </li>
        <li>the organisers of an event you register for;</li>
        <li>partners who work on your project, when you know about it;</li>
        <li>the authorities, when the law requires it.</li>
      </ul>

      <h2>How long we keep it</h2>
      <p>
        As long as we need it to answer you and do the work, and as long as the law asks us to keep
        records such as contracts and invoices. After that we delete it.
      </p>

      <h2>Your rights</h2>
      <p>
        You can ask us what we hold about you, ask for a copy, and ask us to correct it, delete it or
        stop using it. If you agreed to something, you can change your mind at any time. Write to{' '}
        <a href="mailto:info@wethink.ae">info@wethink.ae</a> and we’ll answer within one month.
      </p>
      <p>
        If you’re not satisfied with our answer, you can complain to the data protection authority
        responsible for us in the United Arab Emirates.
      </p>

      <h2>Other websites</h2>
      <p>
        Links to WhatsApp, Instagram, LinkedIn, Facebook and Google Maps open those services, which have
        their own privacy policies. Films from Instagram load only after you press play. Our{' '}
        <Link href="/cookies">Cookie Policy</Link> explains what is kept on your device.
      </p>

      <h2>Changes</h2>
      <p>When we change this policy, we change this page and the date at the top.</p>
    </LegalPage>
  )
}
