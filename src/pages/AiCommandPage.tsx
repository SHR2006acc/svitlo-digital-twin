import { AppShell } from '@/components/layout/AppShell'
import { PageContainer } from '@/components/layout/PageContainer'
import {
  AiCommandHeader,
  AiForecast,
  AiInsightFeed,
  RecommendationPanel,
  RecommendedActions,
  RiskAssessmentPanel,
  SituationAssessment,
} from '@/components/ai-command'
import { ErrorState } from '@/components/ui/ErrorState'
import { Skeleton } from '@/components/ui/Skeleton'
import { useAiCommandData } from '@/features/ai-command/useAiCommandData'

export default function AiCommandPage() {
  const {
    isLoading,
    isError,
    refetch,
    header,
    situation,
    recommendations,
    risks,
    predictions,
    insightFeed,
    recommendedActions,
  } = useAiCommandData()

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

          <RecommendationPanel recommendations={recommendations} />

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
