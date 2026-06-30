'use client'
import { useEffect } from 'react'
import { MeProvider } from '@/contexts/MeContext'
import { SidebarProvider, useSidebar } from '@/contexts/SidebarContext'
import { Sidebar } from '@/components/layout/Sidebar'
import { usePathname } from 'next/navigation'

function RouteChangeCloser() {
  const pathname = usePathname()
  const { closeMobile } = useSidebar()

  useEffect(() => {
    closeMobile()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  return null
}

function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isOnboarding = pathname?.startsWith('/onboarding')

  if (isOnboarding) {
    return <>{children}</>
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <RouteChangeCloser />
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {children}
      </div>
    </div>
  )
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <MeProvider>
      <SidebarProvider>
        <AppShell>{children}</AppShell>
      </SidebarProvider>
    </MeProvider>
  )
}
