'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, MessageSquare, FileText, Lightbulb, Settings, ChevronLeft, ChevronRight, CreditCard, Sparkles, X } from 'lucide-react'
import { useState } from 'react'
import { useMe } from '@/contexts/MeContext'
import { useSidebar } from '@/contexts/SidebarContext'

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/chat',      icon: MessageSquare,   label: 'Chat' },
  { href: '/documents', icon: FileText,         label: 'Documents' },
  { href: '/insights',  icon: Lightbulb,        label: 'Insights' },
]

const roleBadge: Record<string, { label: string; color: string; bg: string }> = {
  owner:   { label: 'Owner',   color: '#14B8C8', bg: 'rgba(20,184,200,0.12)' },
  admin:   { label: 'Admin',   color: '#38C92F', bg: 'rgba(18,199,217,0.12)' },
  manager: { label: 'Manager', color: '#FCD34D', bg: 'rgba(245,158,11,0.12)' },
  member:  { label: 'Member',  color: '#cfe3ee', bg: 'rgba(91,103,122,0.15)'  },
  viewer:  { label: 'Viewer',  color: '#8a96a8', bg: 'rgba(91,103,122,0.10)'  },
}

export function Sidebar() {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)
  const me = useMe()
  const { mobileOpen, closeMobile } = useSidebar()
  const badge = roleBadge[me.user.role] ?? roleBadge.viewer

  const settingsLinks = [
    { href: '/settings/profile', icon: Settings,    label: 'Settings' },
    ...(me.user.role === 'owner' ? [{ href: '/settings/billing', icon: CreditCard, label: 'Billing' }] : []),
  ]

  return (
    <>
      {/* Mobile overlay backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={closeMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed lg:static top-0 left-0 z-50 flex flex-col border-r transition-all duration-200 flex-shrink-0 h-screen lg:min-h-screen
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}
        style={{ width: collapsed ? 56 : 232, background: '#061F4A', borderColor: '#0C2F66' }}
      >
        {/* Logo */}
        <div className="flex items-center gap-2.5 px-3.5 py-4 border-b" style={{ borderColor: '#0C2F66', height: 56 }}>
          <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, #14B8C8, #12C7D9)', boxShadow: '0 0 12px rgba(20,184,200,0.4)' }}>
            <Sparkles className="w-3.5 h-3.5 text-white" />
          </div>
          {!collapsed && (
            <div className="overflow-hidden leading-none flex-1">
              <div className="text-sm font-semibold tracking-tight" style={{ color: '#FFFFFF' }}>CAITO<span className="gradient-text">360</span></div>
              <div className="text-xs mt-0.5 truncate" style={{ color: '#8a96a8' }}>{me.tenant.name}</div>
            </div>
          )}
          {/* Mobile close button */}
          <button
            onClick={closeMobile}
            className="lg:hidden w-7 h-7 rounded flex items-center justify-center flex-shrink-0"
            style={{ color: '#8a96a8' }}
            aria-label="Close menu"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-2 py-3 space-y-0.5 overflow-y-auto">
          {navItems.map(({ href, icon: Icon, label }) => {
            const active = pathname === href || pathname.startsWith(href + '/')
            return (
              <Link key={href} href={href}
                className="group flex items-center gap-2.5 px-2.5 py-2 rounded-md text-sm transition-all relative"
                style={{
                  color: active ? '#FFFFFF' : '#8a96a8',
                  background: active ? '#082A5C' : 'transparent',
                }}
                title={collapsed ? label : undefined}
                onMouseEnter={e => { if (!active) (e.currentTarget as HTMLElement).style.background = '#082A5C'; (e.currentTarget as HTMLElement).style.color = '#cfe3ee' }}
                onMouseLeave={e => { if (!active) { (e.currentTarget as HTMLElement).style.background = 'transparent'; (e.currentTarget as HTMLElement).style.color = '#8a96a8' } }}
              >
                {active && (
                  <span className="absolute left-0 top-1.5 bottom-1.5 w-0.5 rounded-r"
                    style={{ background: 'linear-gradient(to bottom, #14B8C8, #14B8C8)' }} />
                )}
                <Icon className="w-4 h-4 flex-shrink-0" style={{ color: active ? '#14B8C8' : 'inherit' }} />
                {!collapsed && <span className="font-medium">{label}</span>}
                {active && !collapsed && (
                  <span className="ml-auto w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ background: '#14B8C8', boxShadow: '0 0 6px rgba(20,184,200,0.8)' }} />
                )}
              </Link>
            )
          })}
        </nav>

        {/* Bottom */}
        <div className="border-t px-2 py-3 space-y-0.5 flex-shrink-0" style={{ borderColor: '#0C2F66' }}>
          {settingsLinks.map(({ href, icon: Icon, label }) => {
            const active = pathname.startsWith(href)
            return (
              <Link key={href} href={href}
                className="flex items-center gap-2.5 px-2.5 py-2 rounded-md text-sm transition-all"
                style={{ color: active ? '#FFFFFF' : '#8a96a8', background: active ? '#082A5C' : 'transparent' }}
                title={collapsed ? label : undefined}
                onMouseEnter={e => { if (!active) { (e.currentTarget as HTMLElement).style.background = '#082A5C'; (e.currentTarget as HTMLElement).style.color = '#cfe3ee' } }}
                onMouseLeave={e => { if (!active) { (e.currentTarget as HTMLElement).style.background = 'transparent'; (e.currentTarget as HTMLElement).style.color = '#8a96a8' } }}
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                {!collapsed && <span className="font-medium">{label}</span>}
              </Link>
            )
          })}

          {/* User avatar */}
          {!collapsed && (
            <div className="flex items-center gap-2.5 px-2.5 py-2 mt-1 rounded-md" style={{ background: '#082A5C' }}>
              <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-semibold flex-shrink-0"
                style={{ background: 'linear-gradient(135deg, #14B8C8, #12C7D9)' }}>
                {me.user.fullName.split(' ').map((n: string) => n[0]).join('')}
              </div>
              <div className="overflow-hidden flex-1 min-w-0">
                <div className="text-xs font-medium truncate" style={{ color: '#FFFFFF' }}>{me.user.fullName}</div>
                <span className="text-xs px-1.5 py-0.5 rounded font-mono" style={{ color: badge.color, background: badge.bg }}>
                  {badge.label}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Collapse toggle — desktop only */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="hidden lg:flex absolute -right-3 top-14 w-6 h-6 rounded-full items-center justify-center transition-colors z-10"
          style={{ background: '#04183A', border: '1px solid #0C2F66', color: '#8a96a8' }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#FFFFFF'; (e.currentTarget as HTMLElement).style.borderColor = '#0C2F66' }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = '#8a96a8'; (e.currentTarget as HTMLElement).style.borderColor = '#0C2F66' }}
        >
          {collapsed ? <ChevronRight className="w-3 h-3" /> : <ChevronLeft className="w-3 h-3" />}
        </button>
      </aside>
    </>
  )
}
