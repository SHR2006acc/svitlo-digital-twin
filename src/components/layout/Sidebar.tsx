import { Menu, Settings, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

import { useUiStore } from '@/store/useUiStore'
import { SidebarNavigation } from './SidebarNavigation'
import { UserMenu } from './UserMenu'

/** SVG logo mark — gold lightning bolt on transparent background */
function SvitloLogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="32" height="32" rx="8" fill="var(--color-primary)" fillOpacity="0.12" />
      <path
        d="M19 4L9 18h8l-4 10 14-16h-8l4-8z"
        fill="var(--color-primary)"
      />
    </svg>
  )
}

interface SidebarProps {
  /** If true, this sidebar is rendered inside a mobile overlay drawer */
  isMobileDrawer?: boolean
}

export function Sidebar({ isMobileDrawer = false }: SidebarProps) {
  const isCollapsed = useUiStore((s) => s.isSidebarCollapsed)
  const toggleSidebar = useUiStore((s) => s.toggleSidebar)

  return (
    <aside
      className={`
        relative flex flex-col h-full
        bg-svitlo-secondary-bg/80 backdrop-blur-md
        border-r border-svitlo-border
        transition-all duration-300 ease-in-out
        ${isCollapsed && !isMobileDrawer ? 'w-[68px]' : 'w-[300px]'}
      `}
      aria-label="Application Sidebar"
    >
      {/* ── Logo + brand ── */}
      <div
        className={`
          flex items-center h-[80px] shrink-0
          border-b border-svitlo-border px-4
          ${isCollapsed && !isMobileDrawer ? 'justify-center' : 'gap-3'}
        `}
      >
        <Link
          to="/home"
          aria-label="SVITLO — Return to Home"
          className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-svitlo-primary rounded-lg"
        >
          <SvitloLogoMark className="w-8 h-8 shrink-0" />
          {(!isCollapsed || isMobileDrawer) && (
            <span className="font-extrabold text-base tracking-[0.12em] text-svitlo-text-primary select-none">
              SVITLO
            </span>
          )}
        </Link>

        {/* Mobile drawer close button */}
        {isMobileDrawer && (
          <button
            type="button"
            onClick={toggleSidebar}
            className="ml-auto p-1.5 rounded-lg text-svitlo-text-muted hover:text-svitlo-text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-svitlo-primary"
            aria-label="Close navigation"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* ── Navigation ── */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden">
        <SidebarNavigation
          isCollapsed={isCollapsed && !isMobileDrawer}
          onItemClick={isMobileDrawer ? toggleSidebar : undefined}
        />
      </div>

      {/* ── User area + Settings ── */}
      <div className="border-t border-svitlo-border p-3 shrink-0">
        {(!isCollapsed || isMobileDrawer) ? (
          <div className="flex items-center justify-between">
            <UserMenu />
            <Link
              to="/settings"
              className="p-2 rounded-lg text-svitlo-text-muted hover:text-svitlo-primary hover:bg-svitlo-primary/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-svitlo-primary"
              aria-label="Open Settings"
              title="Settings"
            >
              <Settings className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <Link
            to="/settings"
            className="flex items-center justify-center p-2.5 rounded-xl text-svitlo-text-muted hover:text-svitlo-primary hover:bg-svitlo-primary/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-svitlo-primary"
            aria-label="Settings"
            title="Settings"
          >
            <Settings className="w-5 h-5" aria-hidden="true" />
          </Link>
        )}
      </div>

      {/* ── Desktop collapse toggle ── */}
      {!isMobileDrawer && (
        <button
          type="button"
          onClick={toggleSidebar}
          aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className="
            absolute -right-3.5 top-[92px]
            flex items-center justify-center
            w-7 h-7 rounded-full
            bg-svitlo-card border border-svitlo-border
            text-svitlo-text-muted hover:text-svitlo-primary
            hover:border-svitlo-primary/40 hover:shadow-glow
            transition-all duration-150
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-svitlo-primary
            z-10
          "
        >
          <Menu className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      )}
    </aside>
  )
}

/** Mobile overlay drawer — renders the sidebar over content */
export function MobileSidebarDrawer() {
  const isCollapsed = useUiStore((s) => s.isSidebarCollapsed)
  const toggleSidebar = useUiStore((s) => s.toggleSidebar)

  // On mobile, "collapsed" means "drawer is closed"
  const isOpen = !isCollapsed

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-30 bg-svitlo-background/80 backdrop-blur-sm lg:hidden"
            aria-hidden="true"
            onClick={toggleSidebar}
          />
          {/* Drawer */}
          <motion.div
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ type: 'spring', stiffness: 380, damping: 38 }}
            className="fixed inset-y-0 left-0 z-40 lg:hidden"
          >
            <Sidebar isMobileDrawer />
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
