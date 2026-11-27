import type { Metadata } from 'next'
import { readCollection } from '@/lib/cms'
import { ListingPage } from '@/components/listing-page'
import type { PortfolioItem } from '@/components/content-card'
export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Research', description: 'Research domains, learning notes and explorations.' }
export default async function ResearchPage() { return <ListingPage eyebrow="Research / active questions" title="Research" description="Research notes distinguish established findings, personal explorations, and educational demonstrations. No publication status is implied." items={await readCollection<PortfolioItem>('research', 100)} basePath="/research"/> }
