import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { Card } from '@/components/ui/Card'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { TrendingUp } from 'lucide-react'
import type { TimelineAnalyticsItem } from '@/types/analytics'

interface TimelineChartProps {
  data: TimelineAnalyticsItem | null
}

export function TimelineChart({ data }: TimelineChartProps) {
  if (!data) {
    return (
      <Card>
        <SectionHeader title="Timeline Analysis" subtitle="No timeline data available" icon={TrendingUp} />
      </Card>
    )
  }

  const chartData = data.labels.map((label, index) => ({
    label,
    value: data.values[index],
  }))

  return (
    <Card className="space-y-4">
      <SectionHeader
        title={data.metric}
        subtitle={`${data.timeRange} • ${data.labels.length} data points`}
        icon={TrendingUp}
      />
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis 
              dataKey="label" 
              stroke="#888888"
              fontSize={10}
              tick={{ fill: '#888888' }}
            />
            <YAxis 
              stroke="#888888"
              fontSize={10}
              tick={{ fill: '#888888' }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(20, 20, 30, 0.9)',
                border: '1px solid rgba(255, 215, 0, 0.3)',
                borderRadius: '8px',
                color: '#ffffff',
              }}
              labelStyle={{ color: '#ffd700' }}
            />
            <Line 
              type="monotone" 
              dataKey="value" 
              stroke="#ffd700" 
              strokeWidth={2}
              dot={{ fill: '#ffd700', strokeWidth: 2, r: 3 }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="flex items-center justify-between text-[10px] text-svitlo-text-muted">
        {data.minimum !== undefined && data.minimum !== null && <span>Min: {(data.minimum as number).toFixed(1)}</span>}
        {data.average !== undefined && data.average !== null && <span>Avg: {(data.average as number).toFixed(1)}</span>}
        {data.maximum !== undefined && data.maximum !== null && <span>Max: {(data.maximum as number).toFixed(1)}</span>}
      </div>
    </Card>
  )
}
