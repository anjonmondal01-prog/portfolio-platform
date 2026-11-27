import type { CollectionConfig } from 'payload'
import { isAdmin } from '@/access'

export const ContactMethods: CollectionConfig = {
  slug: 'contact-methods', admin: { useAsTitle: 'label' }, access: { create: isAdmin, update: isAdmin, delete: isAdmin, read: ({ req }) => req.user ? true : { active: { equals: true } } },
  fields: [
    { name: 'platform', type: 'text', required: true }, { name: 'value', type: 'text', required: true }, { name: 'label', type: 'text', required: true },
    { name: 'sortOrder', type: 'number', defaultValue: 0 }, { name: 'active', type: 'checkbox', defaultValue: true },
  ],
}
