import { NavLink } from 'react-router-dom'
import { NAVIGATION_ITEMS } from './navigationItems'

interface SidebarNavigationProps {
  isCollapsed?: boolean
  onItemClick?: () => void
}

export function SidebarNavigation({ isCollapsed = false, onItemClick }: SidebarNavigationProps) {
  return (
    <nav className="space-y-1.5 px-3 py-4" aria-label="Global Application Navigation">
      {NAVIGATION_ITEMS.map((item) => {
        const IconComponent = item.icon
        return (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={onItemClick}
            aria-label={item.label}
            title={isCollapsed ? item.label : undefined}
            className={({ isActive }) =>
              `group relative flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-svitlo-primary ${
                isActive
                  ? 'bg-svitlo-primary/10 text-svitlo-primary font-semibold border border-svitlo-primary/30 shadow-glow'
                  : 'text-svitlo-text-secondary hover:text-svitlo-text-primary hover:bg-svitlo-card/60 hover:border-svitlo-border border border-transparent'
              } ${isCollapsed ? 'justify-center px-2' : ''}`
            }
          >
            {({ isActive }) => (
              <>
                <IconComponent
                  className={`w-5 h-5 shrink-0 transition-transform duration-150 group-hover:scale-110 ${
                    isActive ? 'text-svitlo-primary' : 'text-svitlo-text-muted group-hover:text-svitlo-text-secondary'
                  }`}
                  aria-hidden="true"
                />

                {!isCollapsed && (
                  <span className="text-sm tracking-wide truncate">{item.label}</span>
                )}

                {isActive && !isCollapsed && (
                  <span className="ml-auto w-1.5 h-1.5 rounded-full bg-svitlo-primary shadow-glow" />
                )}
              </>
            )}
          </NavLink>
        )
      })}
    </nav>
  )
}
