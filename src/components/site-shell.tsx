import { readGlobal } from '@/lib/cms'
import { Sidebar } from './sidebar'

export async function SiteShell({ children }: { children: React.ReactNode }) {
  const profile = await readGlobal<{ fullName?: string; headline?: string; photo?: { url?: string } }>('profile')
  return <div className="site-shell"><Sidebar name={profile?.fullName} headline={profile?.headline} photo={profile?.photo?.url} /><main className="main-content">{children}</main></div>
}
