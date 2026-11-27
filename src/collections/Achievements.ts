import type { CollectionConfig } from 'payload'
import { isAdmin, publishedOrAdmin } from '@/access'

export const Achievements: CollectionConfig = {
  slug: 'achievements', admin: { useAsTitle: 'title' }, access: { create: isAdmin, update: isAdmin, delete: isAdmin, read: publishedOrAdmin }, versions: { drafts: true },
  fields: [
    { name: 'title', type: 'text', required: true }, { name: 'issuer', type: 'text' }, { name: 'achievementDate', type: 'date' },
    { name: 'description', type: 'textarea' }, { name: 'project', type: 'relationship', relationTo: 'projects' },
    { name: 'certificate', type: 'relationship', relationTo: 'certificates' }, { name: 'media', type: 'relationship', relationTo: 'media', hasMany: true },
    { name: 'verificationUrl', type: 'text' }, { name: 'featured', type: 'checkbox', defaultValue: false },
  ],
}
