import type { Metadata } from 'next'
import { readCollection } from '@/lib/cms'
import { ContactForm } from '@/components/contact-form'
export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Contact' }
type Contact = { label?: string; platform?: string; value?: string }
export default async function ContactPage() { const methods = await readCollection<Contact>('contact-methods', 30); return <><header className="page-header"><span className="eyebrow">Contact / say hello</span><h1>Start a conversation.</h1><p>Use the form to send a message. Active contact methods can also be managed in the CMS.</p></header>{methods.length > 0 && <div className="detail-meta" style={{ marginTop: 24 }}>{methods.map((item, i) => <a key={i} href={item.value?.startsWith('http') ? item.value : `mailto:${item.value}`} rel="noreferrer">{item.label || item.platform} ↗</a>)}</div>}<ContactForm/></> }
