/** The words of the five stories. The order matches the scenes in scenes.ts. */

export type Story = {
  /** the strip along the foot of the hero */
  tab: [small: string, name: string]
  /** how long it stays, in seconds */
  stay: number
  /** the first story is the company itself and has its own layout */
  label?: string
  title?: [first: string, second: string]
  /** one word split in two colours, instead of two lines */
  oneLine?: boolean
  /** colour of the second part of the title */
  tint?: string
  text: string
  action: { label: string; href: string }
}

export const STORIES: Story[] = [
  {
    tab: ['What we do', 'WeThink'],
    // long enough for WeThink, WeBuild and WeGrow
    stay: 8,
    text: 'Cloud, cybersecurity, custom software and data for government, financial institutions and growing companies across the UAE and the Gulf.',
    action: { label: 'See our work', href: '/work' },
  },
  {
    tab: ['Royal Thai Embassy', 'Marhaba Thailand'],
    stay: 7,
    label: 'Royal Thai Embassy, Abu Dhabi',
    title: ['Marhaba', 'Thailand'],
    tint: '#037A8A',
    text: 'Two days of Thai culture at Reem Mall. The invitations, the live programme and the gate are our work.',
    action: { label: 'See the story', href: '/work#marhaba-thailand' },
  },
  {
    tab: ['ADNEC Centre', 'AI Everything Abu Dhabi'],
    stay: 7,
    label: 'ADNEC Centre, 6 October 2026',
    title: ['AI Everything', 'Abu Dhabi'],
    tint: '#1D55D0',
    text: 'You will find us at the festivals, exhibitions and panels around Abu Dhabi. This is the day at AI Everything.',
    action: { label: 'See where we were', href: '/about#presence' },
  },
  {
    tab: ['ERP, CRM, dashboards', 'Business systems'],
    stay: 7,
    label: 'ERP, CRM and dashboards',
    title: ['Business', 'systems'],
    tint: '#4B34C9',
    text: 'Reliable delivery through scalable systems: ERP and CRM, custom applications, portals and booking platforms.',
    action: { label: 'See our services', href: '/services#services' },
  },
  {
    tab: ['Kids-safe streaming', 'KidiVerse'],
    stay: 7,
    label: 'Kids-safe streaming',
    title: ['Kidi', 'Verse'],
    oneLine: true,
    tint: '#7A35D8',
    text: 'We built the trust layer for a children’s streaming platform: parental controls, screen-time limits and content review.',
    action: { label: 'See our projects', href: '/work#projects' },
  },
]
