import type { Metadata } from 'next'
import { readGlobal } from '@/lib/cms'
import { richTextToPlainText } from '@/lib/plain-text'
export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'About' }
type Profile = { fullName?: string; headline?: string; biography?: unknown; professionalSummary?: string; location?: string; education?: string; academicStatus?: string; interests?: string }
export default async function AboutPage() { const p = await readGlobal<Profile>('profile'); return <><header className="page-header"><span className="eyebrow">About / context</span><h1>{p?.fullName || 'A little about me'}</h1><p>{p?.headline || p?.professionalSummary || 'Profile details can be added through the CMS dashboard.'}</p></header><article className="detail-copy">{p?.location && <section><h2>Location</h2><p>{p.location}</p></section>}{p?.education && <section><h2>Education</h2><p>{p.education}</p></section>}{p?.academicStatus && <section><h2>Current status</h2><p>{p.academicStatus}</p></section>}{p?.interests && <section><h2>Areas of interest</h2><p>{p.interests}</p></section>}{(p?.biography || p?.professionalSummary) ? <section><h2>Biography</h2><p>{richTextToPlainText(p.biography) || p.professionalSummary}</p></section> : <div className="empty-note">No biography has been published yet.</div>}</article></> }
