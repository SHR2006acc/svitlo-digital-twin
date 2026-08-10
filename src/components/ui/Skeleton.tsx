interface SkeletonProps {
  className?: string
}

export function Skeleton({ className = 'h-6 w-full' }: SkeletonProps) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-svitlo-card/60 border border-svitlo-border/40 ${className}`}
      aria-hidden="true"
    />
  )
}
