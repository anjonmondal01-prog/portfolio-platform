import { readCollection } from '@/lib/cms'
import { ListingPage } from '@/components/listing-page'
import type { PortfolioItem } from '@/components/content-card'
export const dynamic = 'force-dynamic'
export default async function EngineeringCategory({ params }: { params: Promise<{ category: string }> }) { const { category } = await params; const items = await readCollection<PortfolioItem>('projects', 100); return <ListingPage eyebrow="Engineering / category" title={category.replaceAll('-', ' ')} description="Published projects in this category." items={items.filter((item) => item.category?.toLowerCase().replaceAll(' ', '-') === category)} basePath="/engineering"/> }
