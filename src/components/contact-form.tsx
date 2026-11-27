'use client'

import { FormEvent, useEffect, useRef, useState } from 'react'

declare global { interface Window { turnstile?: { render: (element: HTMLElement, options: { sitekey: string; callback: (token: string) => void; 'expired-callback': () => void; 'error-callback': () => void }) => string; remove: (id: string) => void } } }

export function ContactForm() {
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY
  const widgetRef = useRef<HTMLDivElement>(null)
  const [token, setToken] = useState('')
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)
  useEffect(() => {
    if (!siteKey || !widgetRef.current) return
    const script = document.createElement('script'); script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'; script.async = true; script.defer = true
    script.onload = () => { if (widgetRef.current && window.turnstile) window.turnstile.render(widgetRef.current, { sitekey: siteKey, callback: setToken, 'expired-callback': () => setToken(''), 'error-callback': () => setToken('') }) }
    document.head.append(script)
    return () => { script.remove() }
  }, [siteKey])
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setStatus('')
    const formElement = event.currentTarget
    const form = new FormData(formElement)
    const payload = { name: form.get('name'), email: form.get('email'), subject: form.get('subject'), message: form.get('message'), website: form.get('website'), turnstileToken: token }
    try {
      const response = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      const result = await response.json()
      setStatus(response.ok ? 'Your message was accepted by the email service.' : result.error || 'The message could not be sent. Please try again later.')
      if (response.ok) formElement.reset()
    } catch { setStatus('Unable to reach the contact service. Please try again later.') }
    finally { setBusy(false) }
  }
  return <form className="contact-panel form-grid" onSubmit={submit}>
    <label>Name<input name="name" required maxLength={120} autoComplete="name"/></label>
    <label>Email<input type="email" name="email" required maxLength={254} autoComplete="email"/></label>
    <label>Subject<input name="subject" required maxLength={160}/></label>
    <label>Message<textarea name="message" required minLength={10} maxLength={5000}/></label>
    <label className="honeypot" aria-hidden="true">Leave this field empty<input name="website" tabIndex={-1} autoComplete="off"/></label>
    <div ref={widgetRef} />
    {!siteKey && <small>Bot verification is not configured. The contact service will remain unavailable until Turnstile keys are set.</small>}
    <button className="button-primary" disabled={busy || !token}>{busy ? 'Sending…' : 'Send message ↗'}</button>
    {status && <p className="status-message" role="status">{status}</p>}
  </form>
}
