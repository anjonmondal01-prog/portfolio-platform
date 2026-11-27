'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Atom, BookOpen, BriefcaseBusiness, ChevronDown, Command, FlaskConical, GraduationCap, Menu, X } from 'lucide-react'
import { ThemeToggle } from './theme-toggle'

const groups = [
  { label: 'Overview', href: '/', icon: Command },
  { label: 'Engineering', href: '/engineering', icon: BriefcaseBusiness, children: [{ label: 'All projects', href: '/engineering' }, { label: 'Case studies', href: '/engineering/categories/case-studies' }] },
  { label: 'Research', href: '/research', icon: Atom, children: [{ label: 'Quantum computing', href: '/research/quantum-computing' }, { label: 'Astrophysics', href: '/research/astrophysics' }, { label: 'Artificial intelligence', href: '/research/artificial-intelligence' }, { label: 'Computational science', href: '/research/computational-science' }] },
  { label: 'The lab', href: '/lab', icon: FlaskConical, children: [{ label: 'Quantum circuits', href: '/lab/quantum-circuit-explorer' }, { label: 'Orbital mechanics', href: '/lab/orbital-mechanics' }, { label: 'Neural networks', href: '/lab/neural-network-visualizer' }, { label: 'Data explorer', href: '/lab/scientific-data-explorer' }] },
  { label: 'Expertise', href: '/expertise', icon: GraduationCap },
  { label: 'Writing', href: '/writing', icon: BookOpen },
]

export function Sidebar({ name, headline, photo }: { name?: string; headline?: string; photo?: string }) {
  const path = usePathname()
  const [open, setOpen] = useState(false)
  const [expanded, setExpanded] = useState<string | null>(groups.find((group) => path.startsWith(group.href) && group.href !== '/')?.label ?? null)
  return <>
    <button className="mobile-menu icon-button" onClick={() => setOpen(!open)} aria-label={open ? 'Close navigation' : 'Open navigation'}>{open ? <X /> : <Menu />}</button>
    {open && <button className="nav-scrim" aria-label="Close navigation" onClick={() => setOpen(false)} />}
    <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
      <div className="brand"><span className="brand-mark"><span /></span><span>FIELDNOTES<span className="brand-dot">.</span></span><span className="brand-sub">PORTFOLIO / 01</span></div>
      <div className="profile-chip"><div className="avatar">{photo ? <Image src={photo} alt="" width={40} height={40} unoptimized/> : name?.trim()?.slice(0, 1) || '✳'}</div><div className="profile-copy"><strong>{name || 'Your name'}</strong><span>{headline || 'Portfolio owner'}</span></div><span className="online-dot" aria-hidden="true" /></div>
      <div className="nav-label">EXPLORE</div>
      <nav aria-label="Main navigation">
        {groups.map(({ label, href, icon: Icon, children }) => <div key={href} className="nav-group">
          <div className={`nav-row ${path === href ? 'nav-active' : ''}`}>
            <Link href={href} onClick={() => setOpen(false)}><Icon size={17} strokeWidth={1.7} /><span>{label}</span></Link>
            {children && <button className="expand-button" aria-label={`Toggle ${label} submenu`} aria-expanded={expanded === label} onClick={() => setExpanded(expanded === label ? null : label)}><ChevronDown size={15} /></button>}
          </div>
          {children && expanded === label && <div className="subnav">{children.map((child) => <Link key={child.href} href={child.href} className={path === child.href ? 'subnav-active' : ''} onClick={() => setOpen(false)}>{child.label}</Link>)}</div>}
        </div>)}
      </nav>
      <div className="sidebar-bottom"><Link className="about-link" href="/about">A little about me <span>↗</span></Link><div className="sidebar-controls"><span>APPEARANCE</span><ThemeToggle /></div><div className="sidebar-foot"><span>Dhaka · Earth</span><span>© 2026</span></div></div>
    </aside>
  </>
}
