import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

export type PortfolioItem = { id?: string | number; title?: string; name?: string; slug?: string; summary?: string; abstract?: string; status?: string; domain?: string; category?: string; technologies?: { name: string }[]; proficiency?: string; learningStatus?: string; issuer?: string; file?: { url?: string } | string | number | null }

export function ContentCard({ item, basePath, index = 0 }: { item: PortfolioItem; basePath: string; index?: number }) {
  const href = `${basePath}/${item.slug || ''}`
  return <article className="content-card" style={{ animationDelay: `${index * 70}ms` }}>
    <div className="card-topline"><span>{item.domain || item.category || 'FIELD NOTE'}</span><span className="card-index">{String(index + 1).padStart(2, '0')}</span></div>
    <h3><Link href={href}>{item.title || 'Untitled entry'}<ArrowUpRight size={17} /></Link></h3>
    <p>{item.summary || item.abstract || 'More details will appear here when this entry is published.'}</p>
    <div className="card-foot"><span>{item.status || 'Published'}</span><Link href={href} aria-label={`Read ${item.title || 'entry'}`}>Explore <span>→</span></Link></div>
  </article>
}
