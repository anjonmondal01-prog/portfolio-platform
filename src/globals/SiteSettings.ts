import type { GlobalConfig } from 'payload'
import { isAdmin } from '@/access'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings', label: 'Site settings', access: { read: () => true, update: isAdmin },
  fields: [
    { name: 'siteName', type: 'text', defaultValue: 'Portfolio' }, { name: 'siteDescription', type: 'textarea' },
    { name: 'canonicalUrl', type: 'text' }, { name: 'defaultOgImage', type: 'relationship', relationTo: 'media' },
    { name: 'navigation', type: 'array', fields: [{ name: 'label', type: 'text', required: true }, { name: 'href', type: 'text', required: true }, { name: 'children', type: 'array', fields: [{ name: 'label', type: 'text' }, { name: 'href', type: 'text' }] }] },
  ],
}
