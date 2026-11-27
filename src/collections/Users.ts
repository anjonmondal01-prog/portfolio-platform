import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  auth: { tokenExpiration: 7200, maxLoginAttempts: 5, lockTime: 600000 },
  admin: { useAsTitle: 'email' },
  access: {
    admin: ({ req }) => Boolean(req.user && 'role' in req.user && req.user.role === 'admin'),
    create: ({ req }) => Boolean(req.user && 'role' in req.user && req.user.role === 'admin'),
    read: ({ req }) => Boolean(req.user && 'role' in req.user && req.user.role === 'admin'),
    update: ({ req }) => Boolean(req.user && 'role' in req.user && req.user.role === 'admin'),
    delete: ({ req }) => Boolean(req.user && 'role' in req.user && req.user.role === 'admin'),
  },
  fields: [{ name: 'role', type: 'select', required: true, defaultValue: 'admin', options: [{ label: 'Administrator', value: 'admin' }] }],
}
