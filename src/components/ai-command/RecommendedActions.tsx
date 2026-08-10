import type { ElementType } from 'react'
import {
  AlertTriangle,
  BarChart3,
  Compass,
  Globe,
  Navigation,
  Zap,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Card } from '@/components/ui/Card'
import { SectionHeader } from '@/components/ui/SectionHeader'
import type { RecommendedActionItem } from '@/features/ai-command/aiCommandTypes'

interface RecommendedActionsProps {
  actions: RecommendedActionItem[]
}

const ICONS: Record<string, ElementType> = {
  'action-twin': Globe,
  'action-alerts': AlertTriangle,
  'action-infra': Zap,
  'action-missions': Compass,
  'action-analytics': BarChart3,
}

const ACCENTS: Record<string, string> = {
  'action-twin': 'text-svitlo-primary',
  'action-alerts': 'text-svitlo-critical',
  'action-infra': 'text-svitlo-warning',
  'action-missions': 'text-svitlo-info',
  'action-analytics': 'text-svitlo-success',
}

export function RecommendedActions({ actions }: RecommendedActionsProps) {
  const navigate = useNavigate()

  return (
    <Card>
      <SectionHeader
        title="Recommended Actions"
        subtitle="Navigate to operational modules"
        icon={Navigation}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {actions.map((action) => {
          const Icon = ICONS[action.id] ?? Navigation
          const accent = ACCENTS[action.id] ?? 'text-svitlo-primary'
          return (
            <button
              key={action.id}
              type="button"
              onClick={() => navigate(action.to)}
              className="flex flex-col items-start gap-2 p-3.5 rounded-xl bg-svitlo-background/60 border border-svitlo-border hover:border-svitlo-primary/30 hover:bg-svitlo-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-svitlo-primary transition-all text-left group"
              aria-label={action.label}
            >
              <div
                className={`p-2 rounded-lg bg-svitlo-card border border-svitlo-border group-hover:scale-110 transition-transform ${accent}`}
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
