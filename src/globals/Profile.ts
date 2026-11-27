import type { GlobalConfig } from 'payload'
import { isAdmin } from '@/access'

export const Profile: GlobalConfig = {
  slug: 'profile', label: 'Personal profile', access: { read: () => true, update: isAdmin },
  fields: [
    { name: 'fullName', type: 'text' }, { name: 'headline', type: 'text' }, { name: 'introduction', type: 'textarea' },
    { name: 'biography', type: 'richText' }, { name: 'location', type: 'text' }, { name: 'education', type: 'textarea' },
    { name: 'academicStatus', type: 'text' }, { name: 'interests', type: 'text' }, { name: 'professionalSummary', type: 'textarea' },
    { name: 'photo', type: 'relationship', relationTo: 'media' }, { name: 'coverImage', type: 'relationship', relationTo: 'media' },
    { name: 'resume', type: 'relationship', relationTo: 'media' },
  ],
}
