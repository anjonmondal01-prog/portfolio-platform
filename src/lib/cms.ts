import { getPayload, type CollectionSlug, type GlobalSlug } from 'payload'
import config from '@payload-config'

export async function readCollection<T = Record<string, unknown>>(collection: CollectionSlug, limit = 6, sort = '-updatedAt'): Promise<T[]> {
  if (!process.env.DATABASE_URL) return []
  try {
    const payload = await getPayload({ config })
    const result = await payload.find({ collection, limit, depth: 2, sort, overrideAccess: false })
    return result.docs as T[]
  } catch (error) {
    if (process.env.NODE_ENV !== 'production') console.warn(`CMS collection "${collection}" is not available yet.`, error instanceof Error ? error.message : '')
    return []
  }
}

export async function readBySlug<T = Record<string, unknown>>(collection: CollectionSlug, slug: string): Promise<T | null> {
  if (!process.env.DATABASE_URL) return null
  try {
    const payload = await getPayload({ config })
    const result = await payload.find({ collection, where: { slug: { equals: slug } }, limit: 1, depth: 2, overrideAccess: false })
    return (result.docs[0] as T | undefined) ?? null
  } catch { return null }
}

export async function readGlobal<T = Record<string, unknown>>(slug: GlobalSlug): Promise<T | null> {
  if (!process.env.DATABASE_URL) return null
  try { const payload = await getPayload({ config }); return await payload.findGlobal({ slug, depth: 2, overrideAccess: false }) as T }
  catch { return null }
}
