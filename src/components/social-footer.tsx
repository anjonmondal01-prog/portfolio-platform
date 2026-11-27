import Link from 'next/link'
import { readCollection } from '@/lib/cms'
type Social = { platform?: string; value?: string; label?: string; active?: boolean; sortOrder?: number }
export async function SocialFooter() {
  const links = await readCollection<Social>('social-links', 50)
  return <footer className="footer"><span>Thoughtfully made, still becoming.</span><span><Link href="/contact">Start a conversation ↗</Link>{links.filter((link) => link.active !== false && link.value).sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0)).map((link, index) => <span key={`${link.platform}-${index}`}>　·　<a href={link.value} rel="me noreferrer">{link.label || link.platform} ↗</a></span>)}　·　<Link href="/privacy">Privacy</Link></span></footer>
}
