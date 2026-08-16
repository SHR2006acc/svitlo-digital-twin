import { Card } from '@/components/ui/Card'
import { EmptyState } from '@/components/ui/EmptyState'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { AlertTriangle } from 'lucide-react'
import { ProblemCard } from './ProblemCard'
import type { OperationalProblem } from '@/features/ai-command/aiCommandTypes'

interface ProblemListProps {
  problems: OperationalProblem[]
  selectedProblemId?: string
  onSelectProblem: (problem: OperationalProblem) => void
}

export function ProblemList({ problems, selectedProblemId, onSelectProblem }: ProblemListProps) {
  return (
    <Card>
      <SectionHeader
        title="Current Operational Problems"
        subtitle="Detected issues requiring AI analysis"
        icon={AlertTriangle}
      />

      {problems.length === 0 ? (
        <EmptyState
          title="No active problems"
          description="Operational problems will appear here when alerts, risks, or predictions require attention."
          icon={AlertTriangle}
        />
      ) : (
        <div className="space-y-2.5 max-h-[540px] overflow-y-auto pr-1">
          {problems.map((problem) => (
            <ProblemCard
              key={problem.id}
              problem={problem}
              selected={selectedProblemId === problem.id}
              onSelect={() => onSelectProblem(problem)}
            />
          ))}
        </div>
      )}
    </Card>
  )
}
