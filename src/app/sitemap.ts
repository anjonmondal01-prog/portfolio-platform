import type { MetadataRoute } from 'next'
import { readCollection } from '@/lib/cms'
export const dynamic = 'force-dynamic'
type Item = { slug?: string; updatedAt?: string }
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'
  const fixed = ['', '/engineering', '/research', '/lab', '/lab/quantum-circuit-explorer', '/lab/orbital-mechanics', '/lab/neural-network-visualizer', '/lab/scientific-data-explorer', '/expertise', '/writing', '/about', '/contact', '/resume', '/privacy']
  const [projects, research, articles, experiments] = await Promise.all([readCollection<Item>('projects', 1000), readCollection<Item>('research', 1000), readCollection<Item>('articles', 1000), readCollection<Item>('experiments', 1000)])
  return [...fixed.map((path) => ({ url: `${base}${path}`, lastModified: new Date() })), ...projects.map((item) => ({ url: `${base}/engineering/${item.slug}`, lastModified: item.updatedAt ? new Date(item.updatedAt) : new Date() })), ...research.map((item) => ({ url: `${base}/research/${item.slug}`, lastModified: item.updatedAt ? new Date(item.updatedAt) : new Date() })), ...articles.map((item) => ({ url: `${base}/writing/${item.slug}`, lastModified: item.updatedAt ? new Date(item.updatedAt) : new Date() })), ...experiments.map((item) => ({ url: `${base}/lab/${item.slug}`, lastModified: item.updatedAt ? new Date(item.updatedAt) : new Date() }))]
}
