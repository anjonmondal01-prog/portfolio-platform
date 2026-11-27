import { revalidatePath } from 'next/cache'
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

export const revalidatePublishedContent: CollectionAfterChangeHook = ({ doc }) => {
  if (doc._status === 'published') revalidatePath('/', 'layout')
  else revalidatePath('/', 'layout')
  return doc
}

export const revalidateDeletedContent: CollectionAfterDeleteHook = ({ doc }) => {
  revalidatePath('/', 'layout')
  if (doc.slug) revalidatePath(`/${doc.slug}`)
  return doc
}
