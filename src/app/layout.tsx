import type { Metadata } from 'next'
import './globals.css'
import { SiteShell } from '@/components/site-shell'
import { SocialFooter } from '@/components/social-footer'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { readGlobal } from '@/lib/cms'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const settings = await readGlobal<{ siteName?: string; siteDescription?: string; canonicalUrl?: string; defaultOgImage?: { url?: string } }>('site-settings')
  const name = settings?.siteName || 'Portfolio · Fieldnotes'
  const description = settings?.siteDescription || 'A personal portfolio for engineering, research, and scientific experiments.'
  return {
    title: { default: name, template: `%s · ${name}` }, description,
    metadataBase: new URL(settings?.canonicalUrl || process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'),
    alternates: settings?.canonicalUrl ? { canonical: settings.canonicalUrl } : undefined,
    openGraph: { type: 'website', title: name, description, images: settings?.defaultOgImage?.url ? [settings.defaultOgImage.url] : undefined },
    twitter: { card: 'summary_large_image', title: name, description, images: settings?.defaultOgImage?.url ? [settings.defaultOgImage.url] : undefined },
  }
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`} suppressHydrationWarning><body><SiteShell>{children}<SocialFooter /></SiteShell></body></html>
}
