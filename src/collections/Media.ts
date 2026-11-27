import type { CollectionConfig } from 'payload'
import { isAdmin } from '@/access'

export const Media: CollectionConfig = {
  slug: 'media',
  upload: {
    staticDir: 'media',
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif', 'application/pdf', 'video/mp4', 'video/webm'],
    filesRequiredOnCreate: true,
    adminThumbnail: 'thumbnailURL',
    imageSizes: [{ name: 'thumbnail', width: 640, height: 480, position: 'centre' }],
  },
  admin: { useAsTitle: 'filename', defaultColumns: ['filename', 'mimeType', 'filesize', 'createdAt'] },
  access: { create: isAdmin, update: isAdmin, delete: isAdmin, read: () => true },
  fields: [
    { name: 'alt', type: 'text', admin: { description: 'Required descriptive alternative text for meaningful images.' } },
    { name: 'caption', type: 'text' },
    { name: 'category', type: 'select', options: ['profile', 'project', 'certificate', 'research', 'article', 'experiment', 'other'].map((v) => ({ label: v, value: v })) },
  ],
  hooks: { beforeOperation: [({ operation, args }) => {
    if (operation === 'create' && args.req.file && args.req.file.size > 25 * 1024 * 1024) throw new Error('Uploads must be 25 MB or smaller.')
    return args
  }] },
}
