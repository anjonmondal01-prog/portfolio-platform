import { createHash } from 'node:crypto'
import postgres from 'postgres'
import { Resend } from 'resend'
import { z } from 'zod'

const schema = z.object({
  name: z.string().trim().min(1).max(120), email: z.string().trim().email().max(254),
  subject: z.string().trim().min(1).max(160), message: z.string().trim().min(10).max(5000),
  website: z.string().max(0).optional(), turnstileToken: z.string().min(1),
})
const sql = process.env.DATABASE_URL ? postgres(process.env.DATABASE_URL, { max: 1, idle_timeout: 10 }) : null

function clean(value: string) { return value.replace(/<[^>]*>/g, '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim() }

export async function POST(request: Request) {
  const origin = request.headers.get('origin')
  const expectedOrigin = process.env.NEXT_PUBLIC_SERVER_URL
  if (expectedOrigin && origin && new URL(origin).host !== new URL(expectedOrigin).host) return Response.json({ error: 'Request origin not allowed.' }, { status: 403 })
  let body: unknown
  try { body = await request.json() } catch { return Response.json({ error: 'A valid JSON request is required.' }, { status: 400 }) }
  const parsed = schema.safeParse(body)
  if (!parsed.success) return Response.json({ error: 'Please check the form fields and try again.' }, { status: 400 })
  if (parsed.data.website) return Response.json({ ok: true }, { status: 200 })
  const { TURNSTILE_SECRET_KEY, RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env
  if (!TURNSTILE_SECRET_KEY || !RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL || !sql) return Response.json({ error: 'The contact service is not configured yet.' }, { status: 503 })
  const forwarded = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  const clientHash = createHash('sha256').update(`${process.env.PAYLOAD_SECRET}:${forwarded}`).digest('hex')
  try {
    const verification = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ secret: TURNSTILE_SECRET_KEY, response: parsed.data.turnstileToken, remoteip: forwarded }), cache: 'no-store' })
    const verdict = await verification.json() as { success?: boolean }
    if (!verdict.success) return Response.json({ error: 'Bot verification failed. Please try again.' }, { status: 400 })
    const limited = await sql`INSERT INTO contact_rate_limits (client_hash, window_start, request_count) VALUES (${clientHash}, now(), 1) ON CONFLICT (client_hash) DO UPDATE SET window_start = CASE WHEN contact_rate_limits.window_start < now() - interval '1 hour' THEN now() ELSE contact_rate_limits.window_start END, request_count = CASE WHEN contact_rate_limits.window_start < now() - interval '1 hour' THEN 1 ELSE contact_rate_limits.request_count + 1 END RETURNING request_count`
    if (Number(limited[0]?.request_count) > 5) return Response.json({ error: 'Too many messages. Please wait before trying again.' }, { status: 429 })
    const resend = new Resend(RESEND_API_KEY)
    const result = await resend.emails.send({ from: CONTACT_FROM_EMAIL, to: CONTACT_TO_EMAIL, replyTo: parsed.data.email, subject: `[Portfolio] ${clean(parsed.data.subject)}`, text: `From: ${clean(parsed.data.name)} <${clean(parsed.data.email)}>\n\n${clean(parsed.data.message)}` })
    if (result.error) return Response.json({ error: 'The email service could not accept this message.' }, { status: 502 })
    return Response.json({ ok: true, id: result.data?.id }, { status: 200 })
  } catch (error) {
    console.error('Contact submission failed', error instanceof Error ? error.message : 'unknown error')
    return Response.json({ error: 'The message could not be sent. Please try again later.' }, { status: 502 })
  }
}
