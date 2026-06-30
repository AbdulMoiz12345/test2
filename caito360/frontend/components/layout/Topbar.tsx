'use client'
import { useMe } from '@/contexts/MeContext'
import { useSidebar } from '@/contexts/SidebarContext'
import { Bell, Search, Menu } from 'lucide-react'

export function Topbar({ title }: { title: string }) {
  const me = useMe()
  const { openMobile } = useSidebar()
  const { usage, plan } = me
  const pct = Math.round((usage.questions / plan.maxQuestions) * 100)
  const overLimit = pct >= 90

  return (
    <header className="h-14 flex items-center justify-between gap-2 px-3 sm:px-6 flex-shrink-0"
      style={{
        background: 'rgba(255,255,255,0.85)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: '1px solid #eaf0f5',
      }}>
      {/* Left: hamburger (mobile) + title */}
      <div className="flex items-center gap-2 min-w-0">
        <button
          onClick={openMobile}
          className="lg:hidden w-8 h-8 rounded-md flex items-center justify-center flex-shrink-0 transition-colors"
          style={{ color: '#5B677A' }}
          aria-label="Open menu"
        >
          <Menu className="w-4.5 h-4.5" />
        </button>
        <h1 className="font-semibold text-sm truncate" style={{ color: '#061F4A' }}>{title}</h1>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-1.5 sm:gap-3 flex-shrink-0">
        {/* Usage pill — hidden on the smallest screens, compact on small/medium */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-md" style={{ background: '#eaf0f5', border: '1px solid #eaf0f5' }}>
          <div className="w-10 md:w-16 h-1 rounded-full overflow-hidden" style={{ background: '#eaf0f5' }}>
            <div className="h-full rounded-full transition-all"
              style={{ width: `${Math.min(100, pct)}%`, background: overLimit ? '#EF4444' : '#14B8C8' }} />
          </div>
          <span className="text-xs font-mono whitespace-nowrap" style={{ color: overLimit ? '#EF4444' : '#5B677A' }}>
            <span style={{ color: overLimit ? '#EF4444' : '#061F4A' }}>{usage.questions.toLocaleString()}</span>
            {' / '}{plan.maxQuestions.toLocaleString()}
          </span>
          <span className="hidden md:inline text-xs px-1.5 py-0.5 rounded font-mono" style={{ color: '#14B8C8', background: 'rgba(20,184,200,0.1)' }}>
            {plan.name}
          </span>
        </div>

        {/* Icon buttons */}
        <button className="w-8 h-8 rounded-md flex items-center justify-center transition-colors"
          style={{ color: '#8a96a8', background: 'transparent' }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#eaf0f5'; (e.currentTarget as HTMLElement).style.color = '#5B677A' }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; (e.currentTarget as HTMLElement).style.color = '#8a96a8' }}>
          <Search className="w-3.5 h-3.5" />
        </button>
        <button className="w-8 h-8 rounded-md flex items-center justify-center transition-colors relative"
          style={{ color: '#8a96a8' }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#eaf0f5'; (e.currentTarget as HTMLElement).style.color = '#5B677A' }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; (e.currentTarget as HTMLElement).style.color = '#8a96a8' }}>
          <Bell className="w-3.5 h-3.5" />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full" style={{ background: '#14B8C8' }} />
        </button>
      </div>
    </header>
  )
}
