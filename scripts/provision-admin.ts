import { getPayload } from 'payload'
import config from '../payload.config'

const email = process.env.PROVISION_ADMIN_EMAIL
const password = process.env.PROVISION_ADMIN_PASSWORD
if (!email || !password || password.length < 16) {
  console.error('Set PROVISION_ADMIN_EMAIL and PROVISION_ADMIN_PASSWORD (at least 16 characters) in the environment. No default credentials are provided.')
  process.exit(1)
}
const payload = await getPayload({ config })
const existing = await payload.find({ collection: 'users', where: { email: { equals: email } }, limit: 1, overrideAccess: true })
if (existing.totalDocs) {
  console.error('That administrator account already exists. Use the authenticated CMS password reset flow instead.')
  process.exit(1)
}
await payload.create({ collection: 'users', data: { email, password, role: 'admin' }, overrideAccess: true })
console.log(`Administrator ${email} provisioned. Remove the credentials from the environment after this one-time operation.`)
