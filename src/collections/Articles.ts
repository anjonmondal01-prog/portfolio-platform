import type { CollectionConfig } from 'payload'
import { isAdmin, publishedOrAdmin } from '@/access'
import { lexicalEditor } from '@payloadcms/richtext-lexical'

export const Articles: CollectionConfig = {
  slug: 'articles', admin: { useAsTitle: 'title' }, access: { create: isAdmin, update: isAdmin, delete: isAdmin, read: publishedOrAdmin }, versions: { drafts: true },
  fields: [
    { name: 'title', type: 'text', required: true }, { name: 'slug', type: 'text', required: true, unique: true, index: true },
    { name: 'excerpt', type: 'textarea' }, { name: 'content', type: 'richText', editor: lexicalEditor() },
    { name: 'mdx', type: 'textarea', admin: { description: 'Trusted MDX source. Only administrator-authored MDX is rendered.' } },
    { name: 'category', type: 'text', index: true }, { name: 'tags', type: 'array', fields: [{ name: 'tag', type: 'text', required: true }] },
    { name: 'heroImage', type: 'relationship', relationTo: 'media' }, { name: 'references', type: 'array', fields: [{ name: 'citation', type: 'text' }, { name: 'url', type: 'text' }] },
    { name: 'seoTitle', type: 'text' }, { name: 'seoDescription', type: 'textarea' },
  ],
}
