import type { CollectionConfig } from 'payload'
import { isAdmin, publishedOrAdmin } from '@/access'

export const Projects: CollectionConfig = {
  slug: 'projects',
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'status', '_status', 'updatedAt'] },
  access: { create: isAdmin, update: isAdmin, delete: isAdmin, read: publishedOrAdmin },
  versions: { drafts: true },
  fields: [
    { name: 'title', type: 'text', required: true }, { name: 'slug', type: 'text', required: true, unique: true, index: true },
    { name: 'summary', type: 'textarea', required: true }, { name: 'category', type: 'text', index: true }, { name: 'description', type: 'richText' },
    { name: 'problem', type: 'textarea' }, { name: 'objectives', type: 'textarea' }, { name: 'approach', type: 'richText' },
    { name: 'architecture', type: 'richText' }, { name: 'implementation', type: 'richText' },
    { name: 'contribution', type: 'textarea' }, { name: 'team', type: 'text' },
    { name: 'status', type: 'select', required: true, defaultValue: 'ongoing', options: ['completed', 'ongoing', 'prototype', 'concept'].map((value) => ({ label: value, value })) },
    { name: 'results', type: 'richText' }, { name: 'limitations', type: 'textarea' }, { name: 'lessons', type: 'textarea' },
    { name: 'technologies', type: 'array', fields: [{ name: 'name', type: 'text', required: true }] },
    { name: 'skills', type: 'relationship', relationTo: 'skills', hasMany: true },
    { name: 'research', type: 'relationship', relationTo: 'research', hasMany: true },
    { name: 'gallery', type: 'relationship', relationTo: 'media', hasMany: true },
    { name: 'featured', type: 'checkbox', defaultValue: false, index: true }, { name: 'sortOrder', type: 'number', defaultValue: 0, index: true },
    { name: 'githubUrl', type: 'text' }, { name: 'demoUrl', type: 'text' }, { name: 'documentationUrl', type: 'text' },
    { name: 'seoTitle', type: 'text' }, { name: 'seoDescription', type: 'textarea' },
  ],
}
