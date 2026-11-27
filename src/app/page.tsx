import Link from 'next/link'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { readCollection, readGlobal } from '@/lib/cms'
import { ContentCard, type PortfolioItem } from '@/components/content-card'
import { SectionHeading } from '@/components/section-heading'
import { JsonLd } from '@/components/json-ld'

export const dynamic = 'force-dynamic'

type Profile = { fullName?: string; headline?: string; introduction?: string; interests?: string; academicStatus?: string }

export default async function HomePage() {
  const [profile, projects, research, experiments, articles, achievements] = await Promise.all([
    readGlobal<Profile>('profile'), readCollection<PortfolioItem>('projects', 3, 'sortOrder'), readCollection<PortfolioItem>('research', 3),
    readCollection<PortfolioItem>('experiments', 3), readCollection<PortfolioItem>('articles', 3), readCollection<PortfolioItem>('achievements', 3),
  ])
  const name = profile?.fullName
  const origin = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'
  return <>
    <JsonLd data={{ '@context': 'https://schema.org', '@graph': [
      { '@type': 'WebSite', name: name || 'Portfolio', url: origin },
      ...(name ? [{ '@type': 'Person', name, jobTitle: profile?.headline, description: profile?.introduction, url: origin }] : []),
    ] }} />
    <section className="hero">
      <div>
        <div className="hero-kicker">Independent work · continuously in progress</div>
        <h1>{name ? <>Hello, I’m <em>{name.split(' ')[0]}.</em></> : <>Ideas, made <em>tangible.</em></>}</h1>
        <p className="hero-copy">{profile?.introduction || profile?.headline || 'A living portfolio across engineering, research, and scientific exploration. Add an introduction from the content dashboard to make this space your own.'}</p>
        <div className="hero-actions"><Link className="button-primary" href="/engineering">Explore the work <ArrowUpRight size={15} /></Link><Link className="button-secondary" href="/about">About <ArrowDownRight size={14} /></Link></div>
        {profile?.academicStatus && <div className="hero-kicker" style={{ marginTop: 23 }}>{profile.academicStatus}</div>}
      </div>
      <div className="hero-orbit" aria-label="Abstract orbital motif" role="img"><div className="orbit-ring"/><div className="orbit-ring r2"/><div className="orbit-core">FIELD<br/>01</div></div>
    </section>
    <div className="stat-strip" aria-label="Portfolio areas"><div className="stat-item"><strong>{profile?.interests || 'Engineering'}</strong><span>AREAS OF CURIOSITY</span></div><div className="stat-item"><strong>Research &amp; science</strong><span>QUESTIONS IN MOTION</span></div><div className="stat-item"><strong>Open-ended</strong><span>BUILT TO KEEP GROWING</span></div></div>
    <section className="section-block"><SectionHeading eyebrow="Selected work" title="Engineering" detail="Projects and case studies, published directly from the portfolio desk."/>{projects.length ? <div className="card-grid">{projects.map((item, i) => <ContentCard key={item.id || item.slug} item={item} basePath="/engineering" index={i}/>)}</div> : <div className="empty-note">No projects have been published yet. Published work will appear here automatically.</div>}</section>
    <section className="section-block"><SectionHeading eyebrow="Questions & methods" title="Research" detail="Learning notes and investigations are labeled by their actual stage."/>{research.length ? <div className="card-grid">{research.map((item, i) => <ContentCard key={item.id || item.slug} item={item} basePath="/research" index={i}/>)}</div> : <div className="empty-note">No research entries have been published yet.</div>}</section>
    <section className="section-block"><SectionHeading eyebrow="Small experiments" title="The lab" detail="Interactive scientific tools load only when their page is visited."/>{experiments.length ? <div className="card-grid">{experiments.map((item, i) => <ContentCard key={item.id || item.slug} item={item} basePath="/lab" index={i}/>)}</div> : <div className="empty-note">No lab experiments have been published yet. Explore the lab index for the available experiment framework.</div>}</section>
    <section className="section-block"><SectionHeading eyebrow="Notes from the workbench" title="Recent writing" detail="Technical articles and research notes, managed as editorial content."/>{articles.length ? <div className="card-grid">{articles.map((item, i) => <ContentCard key={item.id || item.slug} item={item} basePath="/writing" index={i}/>)}</div> : <div className="empty-note">No articles have been published yet.</div>}</section>
    {achievements.length > 0 && <section className="section-block"><SectionHeading eyebrow="Recognition" title="Selected achievements"/><div className="card-grid">{achievements.map((item, i) => <ContentCard key={item.id || item.slug || i} item={item} basePath="/expertise" index={i}/>)}</div></section>}
  </>
}
