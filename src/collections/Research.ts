import type { CollectionConfig } from 'payload'
import { isAdmin, publishedOrAdmin } from '@/access'

export const Research: CollectionConfig = {
  slug: 'research', admin: { useAsTitle: 'title' }, access: { create: isAdmin, update: isAdmin, delete: isAdmin, read: publishedOrAdmin }, versions: { drafts: true },
  fields: [
    { name: 'title', type: 'text', required: true }, { name: 'slug', type: 'text', required: true, unique: true, index: true },
    { name: 'domain', type: 'select', required: true, options: ['Quantum Computing', 'Astrophysics', 'Artificial Intelligence', 'Computational Science'].map((value) => ({ label: value, value })) },
    { name: 'status', type: 'select', required: true, options: ['Learning', 'Exploration', 'Experiment', 'Project', 'Publication'].map((value) => ({ label: value, value })) },
    { name: 'abstract', type: 'textarea' }, { name: 'researchQuestion', type: 'textarea' }, { name: 'background', type: 'richText' },
    { name: 'mathematicalFoundations', type: 'richText' }, { name: 'methods', type: 'richText' }, { name: 'results', type: 'richText' },
    { name: 'limitations', type: 'textarea' }, { name: 'references', type: 'array', fields: [{ name: 'citation', type: 'text', required: true }, { name: 'url', type: 'text' }] },
    { name: 'skills', type: 'relationship', relationTo: 'skills', hasMany: true },
    { name: 'media', type: 'relationship', relationTo: 'media', hasMany: true },
  ],
}
