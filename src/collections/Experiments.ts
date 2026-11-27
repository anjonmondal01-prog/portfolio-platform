import type { CollectionConfig } from 'payload'
import { isAdmin, publishedOrAdmin } from '@/access'

export const Experiments: CollectionConfig = {
  slug: 'experiments', admin: { useAsTitle: 'title' }, access: { create: isAdmin, update: isAdmin, delete: isAdmin, read: publishedOrAdmin }, versions: { drafts: true },
  fields: [
    { name: 'title', type: 'text', required: true }, { name: 'slug', type: 'text', required: true, unique: true },
    { name: 'description', type: 'textarea' }, { name: 'visualizationType', type: 'select', required: true, options: ['quantum-circuit', 'orbital-mechanics', 'neural-network', 'data-explorer'].map((value) => ({ label: value, value })) },
    { name: 'mathematicalModel', type: 'textarea' }, { name: 'parameters', type: 'json' }, { name: 'results', type: 'textarea' },
    { name: 'limitations', type: 'textarea' }, { name: 'status', type: 'select', options: ['Learning', 'Exploration', 'Experiment', 'Project'].map((value) => ({ label: value, value })) },
    { name: 'research', type: 'relationship', relationTo: 'research', hasMany: true }, { name: 'media', type: 'relationship', relationTo: 'media', hasMany: true },
  ],
}
