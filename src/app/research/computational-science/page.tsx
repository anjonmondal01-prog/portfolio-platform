import { readCollection } from '@/lib/cms'
import { ListingPage } from '@/components/listing-page'
import type { PortfolioItem } from '@/components/content-card'
export const dynamic = 'force-dynamic'
export default async function ComputationalResearch() { const all = await readCollection<PortfolioItem>('research', 100); return <ListingPage eyebrow="Research domain" title="Computational science" description="Notes and investigations in computational science." items={all.filter((x) => x.domain === 'Computational Science')} basePath="/research"/> }
