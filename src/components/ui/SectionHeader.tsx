import type { ComponentType, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

interface SectionHeaderProps {
  title: string
  subtitle?: string
  icon?: ComponentType<{ className?: string }>
  actionLink?: string
  actionLabel?: string
  extraRight?: ReactNode
}

export function SectionHeader({
  title,
  subtitle,
  icon: IconComponent,
  actionLink,
  actionLabel = 'View all',
  extraRight,
}: SectionHeaderProps) {
  return (
    <div className="flex items-center justify-between gap-4 mb-4">
      <div className="flex items-center gap-2.5">
        {IconComponent && (
          <div className="w-8 h-8 rounded-lg bg-svitlo-primary/10 border border-svitlo-primary/30 flex items-center justify-center text-svitlo-primary">
            <IconComponent className="w-4 h-4" aria-hidden="true" />
          </div>
        )}
        <div>
          <h2 className="text-base font-bold text-svitlo-text-primary tracking-wide">{title}</h2>
          {subtitle && <p className="text-xs text-svitlo-text-muted">{subtitle}</p>}
        </div>
      </div>

      <div className="flex items-center gap-3">
        {extraRight}
        {actionLink && (
          <Link
            to={actionLink}
            className="inline-flex items-center gap-1 text-xs font-semibold text-svitlo-primary hover:underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-svitlo-primary rounded"
          >
            <span>{actionLabel}</span>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        )}
      </div>
    </div>
  )
}
