import type { ReactNode } from 'react'

interface PageContainerProps {
  children: ReactNode
  /** Optional max width override — defaults to the spec-defined 1800px */
  maxWidth?: string
}

/**
 * PageContainer — constrains content width and applies consistent padding
 * inside the scrollable main area of the AppShell.
 */
export function PageContainer({ children, maxWidth = 'max-w-[1800px]' }: PageContainerProps) {
  return (
    <div className={`w-full ${maxWidth} mx-auto p-6`}>
      {children}
    </div>
  )
}
