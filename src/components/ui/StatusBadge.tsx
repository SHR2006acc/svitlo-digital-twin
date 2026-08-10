type StatusVariant = 'Excellent' | 'Good' | 'Fair' | 'Watch' | 'Warning' | 'Critical' | 'Operational' | 'Active' | 'Pending' | 'Completed' | string

interface StatusBadgeProps {
  status: StatusVariant
  className?: string
  /** When true, renders only a small colored dot without label text */
  compact?: boolean
}

export function StatusBadge({ status, className = '', compact = false }: StatusBadgeProps) {
  const getStyle = (s: string) => {
    const lower = s.toLowerCase()
    if (lower === 'excellent' || lower === 'operational' || lower === 'good' || lower === 'completed') {
      return 'bg-svitlo-success/15 border-svitlo-success/30 text-svitlo-success'
    }
    if (lower === 'warning' || lower === 'fair' || lower === 'watch' || lower === 'pending' || lower === 'pending approval' || lower === 'proposed' || lower === 'moderate' || lower === 'medium') {
      return 'bg-svitlo-warning/15 border-svitlo-warning/30 text-svitlo-warning'
    }
    if (lower === 'critical' || lower === 'high' || lower === 'failed') {
      return 'bg-svitlo-critical/15 border-svitlo-critical/30 text-svitlo-critical'
    }
    if (lower === 'active' || lower === 'info' || lower === 'monitoring' || lower === 'escalated') {
      return 'bg-svitlo-info/15 border-svitlo-info/30 text-svitlo-info'
    }
    if (lower === 'low' || lower === 'minimal' || lower === 'resolved') {
      return 'bg-svitlo-success/15 border-svitlo-success/30 text-svitlo-success'
    }
    return 'bg-svitlo-card border-svitlo-border text-svitlo-text-secondary'
  }

  if (compact) {
    return (
      <span
        title={status}
        className={`inline-flex items-center justify-center w-2.5 h-2.5 rounded-full bg-current ${getStyle(status)} border-0 ${className}`}
        aria-label={status}
      />
    )
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold tracking-wide border uppercase ${getStyle(
        status,
      )} ${className}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {status}
    </span>
  )
}
