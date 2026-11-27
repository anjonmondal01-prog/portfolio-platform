import type { Metadata } from 'next'
import { readGlobal } from '@/lib/cms'
export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Resume' }
type Profile = { fullName?: string; resume?: { url?: string; filename?: string } | string | number | null; professionalSummary?: string }
export default async function ResumePage() { const p = await readGlobal<Profile>('profile'); const resume = typeof p?.resume === 'object' && p.resume ? p.resume : null; return <><header className="page-header"><span className="eyebrow">Resume / CV</span><h1>{p?.fullName ? `${p.fullName} · Resume` : 'Resume'}</h1><p>{p?.professionalSummary || 'The current resume is managed through the secure content dashboard.'}</p></header>{resume?.url ? <section className="section-block"><a className="button-primary" href={resume.url} target="_blank" rel="noreferrer">Open {resume.filename || 'resume'} ↗</a><div className="visualization-shell"><iframe src={resume.url} title="Resume PDF preview" width="100%" height="500" /></div></section> : <div className="section-block empty-note">No resume has been uploaded yet.</div>}</> }
