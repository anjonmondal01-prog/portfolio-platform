import type { CollectionConfig } from 'payload'
import { isAdmin, publishedOrAdmin } from '@/access'

export const Certificates: CollectionConfig = {
  slug: 'certificates', admin: { useAsTitle: 'title' }, access: { create: isAdmin, update: isAdmin, delete: isAdmin, read: publishedOrAdmin }, versions: { drafts: true },
  fields: [
    { name: 'title', type: 'text', required: true }, { name: 'issuer', type: 'text', required: true },
    { name: 'issueDate', type: 'date' }, { name: 'expirationDate', type: 'date' }, { name: 'credentialId', type: 'text' },
    { name: 'verificationUrl', type: 'text' }, { name: 'file', type: 'relationship', relationTo: 'media' },
    { name: 'thumbnail', type: 'relationship', relationTo: 'media' }, { name: 'description', type: 'textarea' },
    { name: 'skills', type: 'relationship', relationTo: 'skills', hasMany: true }, { name: 'featured', type: 'checkbox', defaultValue: false },
  ],
}
