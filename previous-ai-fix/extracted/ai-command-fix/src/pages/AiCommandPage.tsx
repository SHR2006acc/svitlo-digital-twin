import { AppShell } from '@/components/layout/AppShell'
import { PageContainer } from '@/components/layout/PageContainer'
import {
  AiCommandHeader,
  AiForecast,
  AiInsightFeed,
  RecommendedActions,
  RiskAssessmentPanel,
  SituationAssessment,
} from '@/components/ai-command'
import { ProblemList } from '@/components/ai-command/ProblemList'
import { AIAnalysisPanel } from '@/components/ai-command/AIAnalysisPanel'
import { RecommendationDetailCard } from '@/components/ai-command/RecommendationCard'
import { ErrorBoundary } from '@/components/ErrorBoundary'
import { ErrorState } from '@/components/ui/ErrorState'
import { Skeleton } from '@/components/ui/Skeleton'
import { useAiCommandData } from '@/features/ai-command/useAiCommandData'
import { useOperationalProblems } from '@/features/ai-command/useOperationalProblems'
import { useAIAnalysis } from '@/features/ai-command/useAIAnalysis'
import type { AIAnalysisContext } from '@/features/ai-command/aiCommandTypes'
import { AlertTriangle, RefreshCw } from 'lucide-react'
import { Card } from '@/components/ui/Card'

export default function AiCommandPage() {
  const {
    isLoading: aiDataLoading,
    isError: aiDataError,
    refetch: refetchAiData,
    header,
    situation,
    risks,
    predictions,
    insightFeed,
    recommendedActions,
  } = useAiCommandData()

  const {
    problems,
    recommendations: allRecommendations,
    isLoading: problemsLoading,
    isError: problemsError,
    refetch: refetchProblems,
  } = useOperationalProblems()

  const {
    context,
    startAnalysis,
    retryAnalysis,
  } = useAIAnalysis({ recommendations: allRecommendations })

  const isLoading = aiDataLoading || problemsLoading
  const isError = aiDataError || problemsError

  const refetch = () => {
    refetchAiData()
    refetchProblems()
  }

  if (isLoading) {
    return (
      <AppShell pageTitle="AI Command">
        <PageContainer>
          <div className="space-y-6">
            <Skeleton className="h-40 w-full" />
            <Skeleton className="h-56 w-full" />
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              <Skeleton className="h-80 xl:col-span-2 w-full" />
              <Skeleton className="h-80 w-full" />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Skeleton className="h-72 w-full" />
              <Skeleton className="h-72 w-full" />
            </div>
            <Skeleton className="h-36 w-full" />
          </div>
        </PageContainer>
      </AppShell>
    )
  }

  if (isError) {
    return (
      <AppShell pageTitle="AI Command">
        <PageContainer>
          <div className="py-12">
            <ErrorState
              message="Unable to load AI command datasets (insights, recommendations, risk, and predictions)."
              onRetry={refetch}
            />
          </div>
        </PageContainer>
      </AppShell>
    )
  }

  return (
    <AppShell pageTitle="AI Command">
      <PageContainer>
        <div className="space-y-6">
          <AiCommandHeader header={header} />

          <SituationAssessment situation={situation} />

          {/* New AI Analysis Workflow */}
          {!context ? (
            <ProblemList
              problems={problems}
              selectedProblemId={undefined}
              onSelectProblem={startAnalysis}
            />
          ) : (
            <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
              <div className="xl:col-span-2">
                <ProblemList
                  problems={problems}
                  selectedProblemId={context.problem.id}
                  onSelectProblem={startAnalysis}
                />
              </div>
              <div className="xl:col-span-3">
                <ErrorBoundary
                  key={context.problem.id}
                  onError={(error) => console.error('AI Analysis panel failed to render:', error)}
                  fallback={(retry) => (
                    <Card hoverGlow={false} className="h-full">
                      <div className="flex flex-col items-center justify-center h-full p-8 text-center">
                        <div className="w-12 h-12 rounded-xl bg-svitlo-critical/10 border border-svitlo-critical/20 flex items-center justify-center text-svitlo-critical mb-4">
                          <AlertTriangle className="w-6 h-6" aria-hidden="true" />
                        </div>
                        <h3 className="text-base font-bold text-svitlo-text-primary mb-2">
                          Something went wrong
                        </h3>
                        <p className="text-sm text-svitlo-text-muted mb-6 max-w-md">
                          The analysis view hit an unexpected error. You can retry the analysis
                          for the selected problem.
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            retry()
                            retryAnalysis()
                          }}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-button bg-svitlo-primary text-svitlo-background text-sm font-bold hover:bg-svitlo-primary/90"
                        >
                          <RefreshCw className="w-4 h-4" aria-hidden="true" />
                          Retry Analysis
                        </button>
                      </div>
                    </Card>
                  )}
                >
                  <AnalysisWorkflowPanel context={context} onRetry={retryAnalysis} />
                </ErrorBoundary>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <RiskAssessmentPanel risks={risks} />
            <AiForecast predictions={predictions} />
          </div>

          <AiInsightFeed insights={insightFeed} />

          <RecommendedActions actions={recommendedActions} />
        </div>
      </PageContainer>
    </AppShell>
  )
}

function AnalysisWorkflowPanel({
  context,
  onRetry,
}: {
  context: AIAnalysisContext
  onRetry: () => void
}) {
  if (context.state === 'analyzing') {
    return (
      <AIAnalysisPanel
        problem={context.problem}
        currentStage={context.currentStage}
        progress={context.progress}
      />
    )
  }

  if (context.state === 'selected') {
    return (
      <div className="flex items-center justify-center h-full p-8 text-svitlo-text-muted">
        Initializing analysis...
      </div>
    )
  }

  if (context.state === 'error') {
    return (
      <Card hoverGlow={false} className="h-full">
        <div className="flex flex-col items-center justify-center h-full p-8 text-center">
          <div className="w-12 h-12 rounded-xl bg-svitlo-critical/10 border border-svitlo-critical/20 flex items-center justify-center text-svitlo-critical mb-4">
            <AlertTriangle className="w-6 h-6" aria-hidden="true" />
          </div>
          <h3 className="text-base font-bold text-svitlo-text-primary mb-2">AI Analysis Failed</h3>
          <p className="text-sm text-svitlo-text-muted mb-6 max-w-md">
            {context.error ??
              'Unable to complete the analysis for this operational problem.'}
          </p>
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-button bg-svitlo-primary text-svitlo-background text-sm font-bold hover:bg-svitlo-primary/90"
          >
            <RefreshCw className="w-4 h-4" aria-hidden="true" />
            Retry Analysis
          </button>
        </div>
      </Card>
    )
  }

  if (
    context.state === 'complete' ||
    context.state === 'approved' ||
    context.state === 'rejected' ||
    context.state === 'reviewing'
  ) {
    if (context.generatedRecommendation) {
      return <RecommendationDetailCard item={context.generatedRecommendation} />
    }

    return (
      <Card hoverGlow={false} className="h-full">
        <div className="flex flex-col items-center justify-center h-full p-8 text-svitlo-text-muted text-center">
          <p className="mb-2">No matching recommendation found for this problem.</p>
          <p className="text-sm mb-6">
            The AI analysis completed but could not generate a specific recommendation based on
            available data.
          </p>
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-button border border-svitlo-border text-sm font-semibold text-svitlo-text-secondary hover:border-svitlo-primary/40 hover:text-svitlo-primary"
          >
            <RefreshCw className="w-4 h-4" aria-hidden="true" />
            Retry Analysis
          </button>
        </div>
      </Card>
    )
  }

  return (
    <Card hoverGlow={false} className="h-full">
      <div className="flex flex-col items-center justify-center h-full p-8 text-center">
        <p className="text-sm text-svitlo-text-muted mb-6">
          Analysis is in an unexpected state. You can retry the analysis for the selected problem.
        </p>
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-button bg-svitlo-primary text-svitlo-background text-sm font-bold hover:bg-svitlo-primary/90"
        >
          <RefreshCw className="w-4 h-4" aria-hidden="true" />
          Retry Analysis
        </button>
      </div>
    </Card>
  )
}
