import type { CollectionConfig } from 'payload'
import { isAdmin, publishedOrAdmin } from '@/access'

export const Skills: CollectionConfig = {
  slug: 'skills', admin: { useAsTitle: 'name' }, access: { create: isAdmin, update: isAdmin, delete: isAdmin, read: publishedOrAdmin }, versions: { drafts: true },
  fields: [
    { name: 'name', type: 'text', required: true, unique: true }, { name: 'category', type: 'text', required: true, index: true },
    { name: 'proficiency', type: 'select', options: ['Learning', 'Working knowledge', 'Proficient', 'Advanced'].map((value) => ({ label: value, value })) },
    { name: 'learningStatus', type: 'select', options: ['Learning', 'Practicing', 'Applied', 'Maintaining'].map((value) => ({ label: value, value })) },
    { name: 'description', type: 'textarea' },
  ],
}
