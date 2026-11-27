import { buildConfig } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { s3Storage } from '@payloadcms/storage-s3'
import sharp from 'sharp'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { Users } from './src/collections/Users'
import { Media } from './src/collections/Media'
import { Projects } from './src/collections/Projects'
import { Skills } from './src/collections/Skills'
import { Certificates } from './src/collections/Certificates'
import { Achievements } from './src/collections/Achievements'
import { Research } from './src/collections/Research'
import { Articles } from './src/collections/Articles'
import { Experiments } from './src/collections/Experiments'
import { SocialLinks } from './src/collections/SocialLinks'
import { ContactMethods } from './src/collections/ContactMethods'
import { Profile } from './src/globals/Profile'
import { SiteSettings } from './src/globals/SiteSettings'
import { revalidatePublishedContent, revalidateDeletedContent } from './src/lib/revalidate'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)
const storageReady = Boolean(process.env.S3_BUCKET && process.env.S3_ACCESS_KEY_ID && process.env.S3_SECRET_ACCESS_KEY && process.env.S3_ENDPOINT)
const publishedCollections = [Projects, Skills, Certificates, Achievements, Research, Articles, Experiments]

for (const collection of publishedCollections) {
  collection.hooks = {
    ...collection.hooks,
    afterChange: [...(collection.hooks?.afterChange ?? []), revalidatePublishedContent],
    afterDelete: [...(collection.hooks?.afterDelete ?? []), revalidateDeletedContent],
  }
}

export default buildConfig({
  secret: process.env.PAYLOAD_SECRET || (process.env.NODE_ENV === 'production' ? '' : 'local-development-only-secret-change-me-32-chars'),
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL,
  admin: { user: Users.slug, importMap: { baseDir: path.resolve(dirname) } },
  editor: lexicalEditor(),
  collections: [Users, Media, Projects, Skills, Certificates, Achievements, Research, Articles, Experiments, SocialLinks, ContactMethods],
  globals: [Profile, SiteSettings],
  db: postgresAdapter({ pool: { connectionString: process.env.DATABASE_URL || 'postgres://portfolio:portfolio@127.0.0.1:5432/portfolio' }, migrationDir: path.resolve(dirname, 'src/migrations') }),
  plugins: [
    s3Storage({
      enabled: storageReady,
      collections: { media: { prefix: 'portfolio-media' } },
      bucket: process.env.S3_BUCKET || '',
      config: {
        region: process.env.S3_REGION || 'auto',
        endpoint: process.env.S3_ENDPOINT,
        forcePathStyle: true,
        credentials: { accessKeyId: process.env.S3_ACCESS_KEY_ID || '', secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '' },
      },
    }),
  ],
  typescript: { outputFile: path.resolve(dirname, 'src/payload-types.ts') },
  sharp,
})
