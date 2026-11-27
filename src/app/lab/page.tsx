import type { Metadata } from 'next'
import { readCollection } from '@/lib/cms'
import { ListingPage } from '@/components/listing-page'
import type { PortfolioItem } from '@/components/content-card'
export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'The Lab', description: 'Interactive scientific experiments and visualizations.' }
export default async function LabPage() { return <ListingPage eyebrow="Lab / simulations" title="The lab" description="Interactive educational demonstrations. Each experiment documents its model and limitations; the visualizations are not substitutes for scientific analysis." items={await readCollection<PortfolioItem>('experiments', 100)} basePath="/lab"/> }
