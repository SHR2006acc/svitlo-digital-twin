import { Menu } from 'lucide-react'

import { useUiStore } from '@/store/useUiStore'
import { LiveIndicator } from './LiveIndicator'
import { NotificationIndicator } from './NotificationIndicator'
import { SimulationBadge } from './SimulationBadge'
import { UserMenu } from './UserMenu'
import { UtcClock } from './UtcClock'

interface HeaderProps {
  pageTitle?: string
}

export function Header({ pageTitle }: HeaderProps) {
  const toggleSidebar = useUiStore((s) => s.toggleSidebar)

  return (
    <header
      className="
        flex items-center h-[80px] px-4 lg:px-6 shrink-0
        bg-svitlo-secondary-bg/80 backdrop-blur-md
        border-b border-svitlo-border
        gap-3
      "
      role="banner"
    >
      {/* Mobile hamburger */}
      <button
        type="button"
        onClick={toggleSidebar}
        className="
          lg:hidden p-2 rounded-lg
          text-svitlo-text-muted hover:text-svitlo-primary
          hover:bg-svitlo-primary/10 transition-colors
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-svitlo-primary
          mr-1
        "
        aria-label="Open navigation"
        aria-haspopup="dialog"
      >
        <Menu className="w-5 h-5" aria-hidden="true" />
      </button>

      {/* Page title (desktop) */}
      {pageTitle && (
        <h1 className="hidden lg:block text-sm font-semibold text-svitlo-text-secondary tracking-wide truncate max-w-[220px]">
          {pageTitle}
        </h1>
      )}

      {/* Spacer */}
      <div className="flex-1" />

      {/* Right controls */}
      <div className="flex items-center gap-2 lg:gap-3">
        {/* Simulation badge — always visible */}
        <SimulationBadge />

        {/* LIVE indicator */}
        <LiveIndicator />

        {/* UTC clock — hidden on very small screens */}
        <div className="hidden sm:block">
          <UtcClock />
        </div>

        {/* Notification/critical alert indicator */}
        <NotificationIndicator />

        {/* Divider */}
        <div className="hidden sm:block w-px h-7 bg-svitlo-border mx-1" aria-hidden="true" />

        {/* User area */}
        <UserMenu />
      </div>
    </header>
  )
}
