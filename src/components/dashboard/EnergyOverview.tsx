import { Zap } from 'lucide-react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Card } from '@/components/ui/Card'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { TrendIndicator } from '@/components/ui/TrendIndicator'

interface EnergyPoint {
  timestamp: string
  produced: number
  restored: number
  lost: number
}

interface EnergyMetrics {
  energyProducedMWh?: number
  energyRestoredMWh?: number
  energyLostMWh?: number
  gridStability?: number
}

interface EnergyOverviewProps {
  timelinePoints: EnergyPoint[]
  metrics?: EnergyMetrics
  status?: string
  trend?: string
  change24Hours?: number
}

export function EnergyOverview({
  timelinePoints,
  metrics,
  status = 'Excellent',
  trend = 'Declining',
  change24Hours = -0.3,
}: EnergyOverviewProps) {
  const produced = metrics?.energyProducedMWh ?? 21866
  const restored = metrics?.energyRestoredMWh ?? 10661.8
  const lost = metrics?.energyLostMWh ?? 2128.7
  const gridStability = metrics?.gridStability ?? 86.4

  return (
    <Card className="h-full">
      <SectionHeader
        title="Energy Overview"
        subtitle="National 24-hour generation & restoration"
        icon={Zap}
        extraRight={
          <div className="flex items-center gap-2">
            <StatusBadge status={status} />
            <TrendIndicator trend={trend} change={change24Hours} />
          </div>
        }
      />

      {/* Summary strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
        {[
          { label: 'Produced', value: `${(produced / 1000).toFixed(1)}K`, unit: 'MWh' },
          { label: 'Restored', value: `${(restored / 1000).toFixed(1)}K`, unit: 'MWh', highlight: true },
          { label: 'Lost', value: `${(lost / 1000).toFixed(1)}K`, unit: 'MWh', warn: true },
          { label: 'Grid Stability', value: `${gridStability}`, unit: '%' },
        ].map((m) => (
          <div
            key={m.label}
            className="flex flex-col gap-0.5 p-3 rounded-xl bg-svitlo-background/60 border border-svitlo-border"
          >
            <span className="text-[10px] font-semibold text-svitlo-text-muted uppercase tracking-wide">
              {m.label}
            </span>
            <span
              className={`text-lg font-extrabold font-mono ${
                m.highlight
                  ? 'text-svitlo-success'
                  : m.warn
                  ? 'text-svitlo-critical'
                  : 'text-svitlo-text-primary'
              }`}
            >
              {m.value}
              <span className="text-xs font-medium ml-0.5 text-svitlo-text-muted">{m.unit}</span>
            </span>
          </div>
        ))}
      </div>

      {/* Recharts area chart */}
      <div className="h-[160px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={timelinePoints}
            margin={{ top: 4, right: 4, left: -20, bottom: 0 }}
          >
            <defs>
              <linearGradient id="gradProduced" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#D4AF37" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradRestored" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22C55E" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#22C55E" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis
              dataKey="timestamp"
              tick={{ fontSize: 10, fill: '#64748B' }}
              axisLine={false}
              tickLine={false}
              interval="preserveStartEnd"
            />
            <YAxis
              tick={{ fontSize: 10, fill: '#64748B' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
            />
            <Tooltip
              contentStyle={{
                background: 'rgba(10,25,47,0.95)',
                border: '1px solid rgba(212,175,55,0.3)',
                borderRadius: '12px',
                fontSize: 11,
                color: '#E2E8F0',
              }}
              formatter={(value: number, name: string) => [
                `${value.toLocaleString()} MWh`,
                name.charAt(0).toUpperCase() + name.slice(1),
              ]}
            />
            <Area
              type="monotone"
              dataKey="produced"
              stroke="#D4AF37"
              strokeWidth={2}
              fill="url(#gradProduced)"
              dot={false}
            />
            <Area
              type="monotone"
              dataKey="restored"
              stroke="#22C55E"
              strokeWidth={2}
              fill="url(#gradRestored)"
              dot={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 mt-2 justify-center text-[11px]">
        {[
          { color: '#D4AF37', label: 'Produced' },
          { color: '#22C55E', label: 'Restored' },
        ].map((l) => (
          <div key={l.label} className="flex items-center gap-1.5 text-svitlo-text-muted">
            <div className="w-3 h-0.5 rounded-full" style={{ background: l.color }} />
            <span>{l.label}</span>
          </div>
        ))}
      </div>
    </Card>
  )
}
