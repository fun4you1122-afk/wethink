import { NextResponse } from 'next/server'

/**
 * Every enquiry, from the form on the home page, the contact page and the
 * drawer, arrives here.
 *
 * Delivery runs on Resend. Until the API key and the sending domain are
 * set up this returns 503 rather than swallowing the message, so the form
 * can tell the visitor to use WhatsApp instead of pretending to have sent
 * something nobody will read.
 */

export const runtime = 'nodejs'

type Body = Record<string, string>

function bad(field: string) {
  return NextResponse.json({ ok: false, field }, { status: 400 })
}

export async function POST(request: Request) {
  let body: Body
  try {
    body = (await request.json()) as Body
  } catch {
    return bad('body')
  }

  const name = (body.name ?? '').trim()
  const email = (body.email ?? '').trim()
  const message = (body.message ?? '').trim()

  if (name.length < 2) return bad('name')
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(email)) return bad('email')
  if (message.length < 4) return bad('message')
  // a hidden field no person fills in
  if ((body.company_website ?? '') !== '') return NextResponse.json({ ok: true })

  const key = process.env.RESEND_API_KEY
  const to = process.env.ENQUIRY_TO ?? 'info@wethink.ae'
  if (!key) {
    return NextResponse.json({ ok: false, reason: 'not-configured' }, { status: 503 })
  }

  const lines = Object.entries(body)
    .filter(([k]) => k !== 'company_website')
    .map(([k, v]) => `${k}: ${v}`)
    .join('\n')

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.ENQUIRY_FROM ?? 'WeThink site <site@wethink.ae>',
      to: [to],
      bcc: process.env.ENQUIRY_BCC ? [process.env.ENQUIRY_BCC] : undefined,
      reply_to: email,
      subject: `Enquiry from ${name}`,
      text: lines,
    }),
  })

  if (!res.ok) return NextResponse.json({ ok: false }, { status: 502 })
  return NextResponse.json({ ok: true })
}
