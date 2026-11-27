import { ContentCard, type PortfolioItem } from './content-card'
import { SectionHeading } from './section-heading'

export function ListingPage({ eyebrow, title, description, items, basePath }: { eyebrow: string; title: string; description: string; items: PortfolioItem[]; basePath: string }) {
  return <><header className="page-header"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p></header><section className="section-block"><SectionHeading eyebrow="Published entries" title="The collection"/>{items.length ? <div className="card-grid">{items.map((item, i) => <ContentCard key={item.id || item.slug || i} item={item} basePath={basePath} index={i}/>)}</div> : <div className="empty-note">Nothing is published here yet. Once an administrator publishes content in the CMS, it will show up here without a redeploy.</div>}</section></>
}
