import type { Access } from 'payload'

export const isAdmin: Access = ({ req }) => Boolean(req.user && 'role' in req.user && req.user.role === 'admin')

export const publishedOrAdmin: Access = ({ req }) => {
  if (req.user && 'role' in req.user && req.user.role === 'admin') return true
  return { _status: { equals: 'published' } }
}

export const adminOnly: Access = ({ req }) => Boolean(req.user && 'role' in req.user && req.user.role === 'admin')
