import { ArrowDownRight, ArrowUpRight, Minus } from 'lucide-react'

interface TrendIndicatorProps {
  trend?: 'Improving' | 'Stable' | 'Declining' | string
  change?: number
  unit?: string
  className?: string
}

export function TrendIndicator({ trend, change, unit = '%', className = '' }: TrendIndicatorProps) {
  const isPositive = change !== undefined && change > 0
  const isNegative = change !== undefined && change < 0
  const isStable = trend === 'Stable' || change === 0 || change === undefined

  return (
    <div
      className={`inline-flex items-center gap-1 text-xs font-semibold ${
        isPositive
          ? 'text-svitlo-success'
          : isNegative
          ? 'text-svitlo-critical'
          : 'text-svitlo-text-muted'
      } ${className}`}
    >
      {isPositive && <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />}
      {isNegative && <ArrowDownRight className="w-3.5 h-3.5" aria-hidden="true" />}
      {isStable && <Minus className="w-3.5 h-3.5" aria-hidden="true" />}
      <span>
        {change !== undefined ? `${change > 0 ? '+' : ''}${change}${unit}` : trend || 'Stable'}
      </span>
    </div>
  )
}
