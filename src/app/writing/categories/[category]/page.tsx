import { readCollection } from '@/lib/cms'
import { ListingPage } from '@/components/listing-page'
import type { PortfolioItem } from '@/components/content-card'
export const dynamic = 'force-dynamic'
export default async function WritingCategory({ params }: { params: Promise<{ category: string }> }) { const { category } = await params; const items = await readCollection<PortfolioItem>('articles', 100); return <ListingPage eyebrow="Writing / category" title={category.replaceAll('-', ' ')} description="Published writing in this category." items={items.filter((item) => item.category?.toLowerCase().replaceAll(' ', '-') === category)} basePath="/writing"/> }
