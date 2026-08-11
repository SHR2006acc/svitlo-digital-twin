import { AppShell } from '@/components/layout/AppShell'
import { PageContainer } from '@/components/layout/PageContainer'
import { ErrorState } from '@/components/ui/ErrorState'
import { Skeleton } from '@/components/ui/Skeleton'
import { useAiCommanderData } from '@/features/ai-commander/useAiCommanderData'

import { 
  AiCommanderHeader,
  DecisionOverview,
  ResponsePlanVisualizer,
  ReasoningPanel,
  DecisionWorkflow,
  DecisionHistory,
  SimulationControls
} from '@/components/ai-commander'

export default function AiCommanderPage() {
  const {
    isLoading,
    isError,
    refetch,
    header,
    selectedRecommendation,
    responsePlan,
    reasoningPlaybook,
    decisionHistory,
    scenarios,
    activeScenario,
    simulation
  } = useAiCommanderData()

  if (isLoading) {
    return (
      <AppShell pageTitle="AI Commander">
        <PageContainer>
          <div className="space-y-6">
            <Skeleton className="h-40 w-full" />
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
              <div className="xl:col-span-8 space-y-6">
                <Skeleton className="h-64 w-full" />
                <Skeleton className="h-96 w-full" />
              </div>
              <div className="xl:col-span-4 space-y-6">
                <Skeleton className="h-80 w-full" />
                <Skeleton className="h-80 w-full" />
              </div>
            </div>
          </div>
        </PageContainer>
      </AppShell>
    )
  }

  if (isError) {
    return (
      <AppShell pageTitle="AI Commander">
        <PageContainer>
          <div className="py-12">
            <ErrorState
              message="Unable to load AI Commander datasets (plans, scenarios, and reasoning)."
              onRetry={refetch}
            />
          </div>
        </PageContainer>
      </AppShell>
    )
  }

  return (
    <AppShell pageTitle="AI Commander">
      <PageContainer>
        <div className="space-y-6">
          {/* 1. Header with simulation status and overall stats */}
          <AiCommanderHeader header={header} />

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
            {/* Left Column - Decision & Plans (8 cols) */}
            <div className="xl:col-span-8 space-y-6">
              {/* 2. Decision Overview - What needs attention? */}
              <DecisionOverview recommendation={selectedRecommendation} />

              {/* 3. Response Plan Visualizer & Comparison */}
              <ResponsePlanVisualizer responsePlan={responsePlan} />

              {/* 4. Explainability - Why this plan? */}
              <ReasoningPanel playbook={reasoningPlaybook} />
            </div>

            {/* Right Column - Controls & History (4 cols) */}
            <div className="xl:col-span-4 space-y-6">
              {/* 5. Human Decision Workflow - Approve/Deploy */}
              <DecisionWorkflow recommendation={selectedRecommendation} responsePlan={responsePlan} />

              {/* 6. Simulation Sandbox - What-if? */}
              <SimulationControls 
                scenarios={scenarios} 
                activeScenario={activeScenario} 
                simulation={simulation}
              />

              {/* 7. Decision History - Audit Trail */}
              <DecisionHistory history={decisionHistory} />
            </div>
          </div>
        </div>
      </PageContainer>
    </AppShell>
  )
}
