import type { HTMLAttributes, ReactNode } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  className?: string
  hoverGlow?: boolean
}

export function Card({ children, className = '', hoverGlow = true, ...props }: CardProps) {
  return (
    <div
      className={`
        bg-svitlo-card/80 backdrop-blur-md
        border border-svitlo-border
        rounded-card p-5
        transition-all duration-200
        ${hoverGlow ? 'hover:border-svitlo-primary/30 hover:shadow-glow' : ''}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  )
}
