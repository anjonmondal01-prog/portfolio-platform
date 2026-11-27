import { readCollection } from '@/lib/cms'
import { ListingPage } from '@/components/listing-page'
import type { PortfolioItem } from '@/components/content-card'
export const dynamic = 'force-dynamic'
export default async function AIResearch() { const all = await readCollection<PortfolioItem>('research', 100); return <ListingPage eyebrow="Research domain" title="Artificial intelligence" description="Notes and investigations in artificial intelligence." items={all.filter((x) => x.domain === 'Artificial Intelligence')} basePath="/research"/> }
