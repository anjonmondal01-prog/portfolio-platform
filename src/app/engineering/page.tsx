import type { Metadata } from 'next'
import { readCollection } from '@/lib/cms'
import { ListingPage } from '@/components/listing-page'
import type { PortfolioItem } from '@/components/content-card'
export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Engineering', description: 'Engineering projects and case studies.' }
export default async function EngineeringPage() { return <ListingPage eyebrow="Engineering / portfolio" title="Projects & case studies" description="A record of things built, approaches taken, lessons learned, and work still in progress." items={await readCollection<PortfolioItem>('projects', 100, 'sortOrder')} basePath="/engineering"/> }
