import type { ComponentType, ReactNode } from 'react'
import { AppShell } from '@/components/layout/AppShell'
import { PageContainer } from '@/components/layout/PageContainer'

interface FoundationPageProps {
  /** Navigation label / page title */
  title: string
  /** Short operational description of what this module will do */
  description: string
  /** Lucide icon component */
  icon: ComponentType<{ className?: string }>
  /** Estimated milestone when this module arrives */
  milestone: string
  /** Optional additional context */
  children?: ReactNode
}

/**
 * FoundationPage — reusable shell for placeholder pages that are
 * architecturally wired up but not yet implemented.
 *
 * Each page shows:
 *  - correct title + icon
 *  - operational purpose description
 *  - milestone badge
 *  - NO fake data, NO Lorem Ipsum
 */
export function FoundationPage({
  title,
  description,
  icon: IconComponent,
  milestone,
  children,
}: FoundationPageProps) {
  return (
    <AppShell pageTitle={title}>
      <PageContainer>
        <div className="min-h-[calc(100vh-80px-48px)] flex flex-col items-center justify-center py-16">
          {/* Icon */}
          <div className="mb-6 w-20 h-20 rounded-card flex items-center justify-center bg-svitlo-primary/10 border border-svitlo-primary/20 shadow-glow">
            <IconComponent className="w-9 h-9 text-svitlo-primary" />
          </div>

          {/* Milestone badge */}
          <span className="mb-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-svitlo-card border border-svitlo-border text-svitlo-text-muted">
            <span className="w-1.5 h-1.5 rounded-full bg-svitlo-warning" />
            {milestone}
          </span>

          {/* Title */}
          <h1 className="text-3xl font-bold text-svitlo-text-primary text-center mb-4">
            {title}
          </h1>

          {/* Description */}
          <p className="max-w-xl text-center text-svitlo-text-secondary leading-relaxed text-sm">
            {description}
          </p>

          {children && (
            <div className="mt-10 w-full max-w-xl">
              {children}
            </div>
          )}
        </div>
      </PageContainer>
    </AppShell>
  )
}
