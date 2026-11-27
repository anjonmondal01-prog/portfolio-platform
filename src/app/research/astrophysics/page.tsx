import { readCollection } from '@/lib/cms'
import { ListingPage } from '@/components/listing-page'
import type { PortfolioItem } from '@/components/content-card'
export const dynamic = 'force-dynamic'
export default async function AstrophysicsResearch() { const all = await readCollection<PortfolioItem>('research', 100); return <ListingPage eyebrow="Research domain" title="Astrophysics" description="Notes and investigations in astrophysics." items={all.filter((x) => x.domain === 'Astrophysics')} basePath="/research"/> }
