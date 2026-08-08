import type { ReactNode } from 'react'

import { Header } from './Header'
import { MobileSidebarDrawer, Sidebar } from './Sidebar'

interface AppShellProps {
  children: ReactNode
  pageTitle?: string
}

/**
 * AppShell — wraps every operational page.
 *
 * Layout:
 *   ┌──────────┬─────────────────────────┐
 *   │  Sidebar │  Header                  │
 *   │          ├─────────────────────────┤
 *   │          │  children               │
 *   └──────────┴─────────────────────────┘
 *
 * The sidebar is persistent on desktop and becomes a drawer on mobile.
 */
export function AppShell({ children, pageTitle }: AppShellProps) {

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-svitlo-background">
      {/* ── Desktop sidebar ── */}
      <div className="hidden lg:flex h-full shrink-0 transition-all duration-300">
        <Sidebar />
      </div>

      {/* ── Mobile sidebar drawer ── */}
      <MobileSidebarDrawer />

      {/* ── Main content column ── */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <Header pageTitle={pageTitle} />

        <main
          id="main-content"
          className="flex-1 overflow-y-auto overflow-x-hidden"
          aria-label="Main content"
        >
          {children}
        </main>
      </div>
    </div>
  )
}
