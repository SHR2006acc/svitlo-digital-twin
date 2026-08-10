import {
  AlertTriangle,
  BarChart2,
  Compass,
  FileText,
  LayoutDashboard,
  Settings,
  Zap,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Card } from '@/components/ui/Card'
import { SectionHeader } from '@/components/ui/SectionHeader'

interface QuickAction {
  id: string
  label: string
  description: string
  icon: React.ElementType
  to: string
  accent: string
}

const ACTIONS: QuickAction[] = [
  {
    id: 'qa-alerts',
    label: 'Respond to Alert',
    description: 'Review & dispatch for active incidents',
    icon: AlertTriangle,
    to: '/alerts',
    accent: 'text-svitlo-critical',
  },
  {
    id: 'qa-mission',
    label: 'Create Mission',
    description: 'Plan and deploy a field operation',
    icon: Compass,
    to: '/missions',
    accent: 'text-svitlo-warning',
  },
  {
    id: 'qa-twin',
    label: 'Digital Twin',
    description: 'Inspect live infrastructure map',
    icon: LayoutDashboard,
    to: '/digital-twin',
    accent: 'text-svitlo-primary',
  },
  {
    id: 'qa-energy',
    label: 'Energy Analytics',
    description: 'View grid & generation metrics',
    icon: Zap,
    to: '/analytics',
    accent: 'text-svitlo-success',
  },
  {
    id: 'qa-reports',
    label: 'Generate Report',
    description: 'Export situational report',
    icon: FileText,
    to: '/reports',
    accent: 'text-svitlo-info',
  },
  {
    id: 'qa-infrastructure',
    label: 'Infrastructure',
    description: 'Manage assets and facilities',
    icon: BarChart2,
    to: '/infrastructure',
    accent: 'text-svitlo-text-secondary',
  },
]

export function QuickActions() {
  const navigate = useNavigate()

  return (
    <Card>
      <SectionHeader
        title="Quick Actions"
        subtitle="Common command operations"
        icon={Settings}
      />

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {ACTIONS.map((action) => {
          const Icon = action.icon
          return (
            <button
              key={action.id}
              id={action.id}
              type="button"
              onClick={() => navigate(action.to)}
              className="flex flex-col items-start gap-2 p-3.5 rounded-xl bg-svitlo-background/60 border border-svitlo-border hover:border-svitlo-primary/30 hover:bg-svitlo-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-svitlo-primary focus-visible:ring-offset-1 focus-visible:ring-offset-svitlo-card transition-all text-left group"
              aria-label={action.label}
            >
              <div
                className={`p-2 rounded-lg bg-svitlo-card border border-svitlo-border group-hover:scale-110 transition-transform ${action.accent}`}
              >
                <Icon className="w-4 h-4" aria-hidden="true" />
              </div>
              <div>
                <div className="text-[12px] font-bold text-svitlo-text-primary leading-tight">
                  {action.label}
                </div>
                <div className="text-[11px] text-svitlo-text-muted mt-0.5 leading-snug">
                  {action.description}
                </div>
              </div>
            </button>
          )
        })}
      </div>
    </Card>
  )
}
