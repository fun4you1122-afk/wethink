'use client'

import { useState } from 'react'
import { COMPANY } from '@/content/company'
import { UI } from '@/content/ui'
import { SERVICES, serviceTitle } from '@/content/services'
import type { Lang } from '@/lib/i18n'

type State = 'idle' | 'sending' | 'sent' | 'failed'

export default function EnquiryForm({ lang }: { lang: Lang }) {
  const [state, setState] = useState<State>('idle')
  const f = UI.form

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget).entries())
    setState('sending')
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, lang }),
      })
      setState(res.ok ? 'sent' : 'failed')
    } catch {
      setState('failed')
    }
  }

  if (state === 'sent') {
    return (
      <div className="form form-done">
        <p className="form-done-line">{f.sent[lang]}</p>
        <a className="btn btn-outline" href={COMPANY.whatsapp} target="_blank" rel="noopener noreferrer">
          <span className="btn-bg" aria-hidden="true" />
          <span className="btn-inner">WhatsApp</span>
        </a>
      </div>
    )
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="form-row">
        <label className="field">
          <span>{f.name[lang]}</span>
          <input id="f-name" name="name" required autoComplete="name" />
        </label>
        <label className="field">
          <span>{f.organisation[lang]}</span>
          <input id="f-org" name="organisation" autoComplete="organization" />
        </label>
      </div>
      <div className="form-row">
        <label className="field">
          <span>{f.email[lang]}</span>
          <input id="f-email" name="email" type="email" required autoComplete="email" />
        </label>
        <label className="field">
          <span>{f.phone[lang]}</span>
          <input id="f-phone" name="phone" inputMode="tel" autoComplete="tel" />
        </label>
      </div>
      <label className="field">
        <span>{f.subject[lang]}</span>
        <select id="f-subject" name="subject" defaultValue="">
          <option value="" disabled>
            —
          </option>
          {SERVICES.map((s) => (
            <option key={s.slug} value={s.slug}>
              {serviceTitle(s, lang)}
            </option>
          ))}
          <option value="join-us">{f.joinUs[lang]}</option>
          <option value="other">{f.somethingElse[lang]}</option>
        </select>
      </label>
      <label className="field">
        <span>{f.message[lang]}</span>
        <textarea id="f-message" name="message" rows={4} required />
      </label>
      <label className="consent">
        <input id="f-consent" name="consent" type="checkbox" required />
        <span>{f.consent[lang]}</span>
      </label>

      {state === 'failed' && (
        <p className="form-error" role="alert">
          {f.failed[lang]}
        </p>
      )}

      <button type="submit" className="btn btn-solid form-send" disabled={state === 'sending'}>
        <span className="btn-bg" aria-hidden="true" />
        <span className="btn-inner">{state === 'sending' ? f.sending[lang] : f.send[lang]}</span>
      </button>
    </form>
  )
}
