import { readCollection } from '@/lib/cms'
import { ListingPage } from '@/components/listing-page'
import type { PortfolioItem } from '@/components/content-card'
export const dynamic = 'force-dynamic'
export default async function QuantumResearch() { const all = await readCollection<PortfolioItem>('research', 100); return <ListingPage eyebrow="Research domain" title="Quantum computing" description="Learning, exploration, experiments, projects, and publications are identified by their actual status." items={all.filter((x) => x.domain === 'Quantum Computing')} basePath="/research"/> }
