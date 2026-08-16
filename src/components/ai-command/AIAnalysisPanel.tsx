import { motion } from 'framer-motion'
import { Card } from '@/components/ui/Card'
import { BrainCircuit, CheckCircle2, Circle } from 'lucide-react'
import type { OperationalProblem, AnalysisStage } from '@/features/ai-command/aiCommandTypes'

interface AIAnalysisPanelProps {
  problem: OperationalProblem
  currentStage: AnalysisStage
  progress: number
}

const STAGE_CONFIG: Record<AnalysisStage, { label: string; index: number }> = {
  telemetry: { label: 'Telemetry Analysis', index: 0 },
  risk: { label: 'Risk Assessment', index: 1 },
  resources: { label: 'Resource Availability', index: 2 },
  prediction: { label: 'Failure Prediction', index: 3 },
  recommendation: { label: 'Recommendation Generation', index: 4 },
}

function StageIndicator({
  stage,
  currentStage,
}: {
  stage: AnalysisStage
  currentStage: AnalysisStage
}) {
  const config = STAGE_CONFIG[stage]
  const currentConfig = STAGE_CONFIG[currentStage]
  const currentIndex = currentConfig.index
  const stageIndex = config.index

  let status: 'pending' | 'active' | 'complete' = 'pending'
  if (stageIndex < currentIndex) {
    status = 'complete'
  } else if (stageIndex === currentIndex) {
    status = 'active'
  }

  return (
    <div className="flex items-center gap-3">
      <div className="relative">
        {status === 'complete' ? (
          <CheckCircle2 className="w-5 h-5 text-svitlo-success" aria-hidden="true" />
        ) : status === 'active' ? (
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            <BrainCircuit className="w-5 h-5 text-svitlo-primary" aria-hidden="true" />
          </motion.div>
        ) : (
          <Circle className="w-5 h-5 text-svitlo-border" aria-hidden="true" />
        )}
      </div>
      <span
        className={`text-sm font-medium ${
          status === 'complete'
            ? 'text-svitlo-success'
            : status === 'active'
              ? 'text-svitlo-primary'
              : 'text-svitlo-text-muted'
        }`}
      >
        {config.label}
      </span>
    </div>
  )
}

function ProgressBar({ progress }: { progress: number }) {
  return (
    <div className="w-full h-1.5 bg-svitlo-border rounded-full overflow-hidden">
      <motion.div
        className="h-full bg-svitlo-primary"
        initial={{ width: 0 }}
        animate={{ width: `${progress}%` }}
        transition={{ duration: 0.3 }}
      />
    </div>
  )
}

export function AIAnalysisPanel({ problem, currentStage, progress }: AIAnalysisPanelProps) {
  const stages: AnalysisStage[] = ['telemetry', 'risk', 'resources', 'prediction', 'recommendation']

  return (
    <Card hoverGlow={false} className="h-full">
      <div className="space-y-6" aria-live="polite" aria-atomic="true">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-svitlo-primary/10 border border-svitlo-primary/20 flex items-center justify-center text-svitlo-primary">
            <BrainCircuit className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-svitlo-text-primary">AI Decision Engine</h3>
            <p className="text-sm text-svitlo-text-muted">Analyzing operational conditions</p>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-svitlo-card/50 border border-svitlo-border">
          <div className="text-sm font-medium text-svitlo-text-primary mb-1">
            {problem.title}
          </div>
          <div className="text-xs text-svitlo-text-muted">{problem.cityLabel || problem.cityId}</div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs text-svitlo-text-muted">
            <span>Analysis Progress</span>
            <span aria-live="polite">{Math.round(progress)}%</span>
          </div>
          <ProgressBar progress={progress} />
        </div>

        <div className="space-y-3" role="list" aria-label="Analysis stages">
          {stages.map((stage) => (
            <StageIndicator
              key={stage}
              stage={stage}
              currentStage={currentStage}
            />
          ))}
        </div>

        <div className="pt-4 border-t border-svitlo-border/60">
          <p className="text-xs text-svitlo-text-secondary leading-relaxed">
            The decision engine is correlating telemetry, infrastructure health, risk
            assessments, and available resources to generate an evidence-based
            recommendation.
          </p>
        </div>
      </div>
    </Card>
  )
}
