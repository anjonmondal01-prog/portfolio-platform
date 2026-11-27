import type { Metadata } from 'next'
import { readCollection } from '@/lib/cms'
import { ListingPage } from '@/components/listing-page'
import type { PortfolioItem } from '@/components/content-card'
export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Writing', description: 'Technical articles and research notes.' }
export default async function WritingPage() { return <ListingPage eyebrow="Writing / field notes" title="Writing" description="Articles, tutorials and research notes. Content is managed and published in the CMS." items={await readCollection<PortfolioItem>('articles', 100)} basePath="/writing"/> }
