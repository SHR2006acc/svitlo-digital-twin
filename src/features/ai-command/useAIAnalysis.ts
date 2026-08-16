import { useState, useCallback, useEffect, useRef } from 'react'
import type {
  AIAnalysisContext,
  AnalysisStage,
  OperationalProblem,
  RecommendationViewItem,
} from './aiCommandTypes'
import type { Recommendation } from '@/types/ai'
import { cityLabel } from './aiCommandSelectors'
import { findBestRecommendation } from './recommendationMatching'

const STAGE_DURATION_MS = 600
const TOTAL_STAGES = 5
const STAGES: AnalysisStage[] = ['telemetry', 'risk', 'resources', 'prediction', 'recommendation']

interface UseAIAnalysisProps {
  recommendations: Recommendation[]
}

function recommendationToViewItem(recommendation: Recommendation): RecommendationViewItem {
  const impactParts: string[] = []
  if (recommendation.estimatedPopulationProtected != null) {
    impactParts.push(
      `${recommendation.estimatedPopulationProtected.toLocaleString()} population protected`,
    )
  }
  if (recommendation.estimatedRecoveryTimeMinutes != null) {
    impactParts.push(`${recommendation.estimatedRecoveryTimeMinutes} min recovery`)
  }
  if (recommendation.estimatedEnergyRecoveredMWh != null) {
    impactParts.push(`${recommendation.estimatedEnergyRecoveredMWh} MWh recovered`)
  }
  if (recommendation.riskReductionPercentage != null) {
    impactParts.push(`${recommendation.riskReductionPercentage}% risk reduction`)
  }

  return {
    recommendation,
    cityLabel: cityLabel(recommendation.cityId),
    title: `${recommendation.recommendationType} — ${recommendation.assetType} (${recommendation.assetId})`,
    impactSummary: impactParts.length > 0 ? impactParts.join(' · ') : undefined,
  }
}

export function useAIAnalysis({ recommendations }: UseAIAnalysisProps) {
  const [context, setContext] = useState<AIAnalysisContext | null>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const analysisGenerationRef = useRef(0)

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }, [])

  const reset = useCallback(() => {
    clearTimer()
    analysisGenerationRef.current += 1
    setContext(null)
  }, [clearTimer])

  const completeAnalysis = useCallback(
    (generation: number, problem: OperationalProblem) => {
      if (generation !== analysisGenerationRef.current) return

      try {
        const relatedRecommendation = findBestRecommendation(problem, recommendations)

        setContext((prev) => {
          if (!prev || generation !== analysisGenerationRef.current) return prev

          return {
            ...prev,
            state: 'complete',
            progress: 100,
            completedAt: new Date(),
            error: undefined,
            generatedRecommendation: relatedRecommendation
              ? recommendationToViewItem(relatedRecommendation)
              : undefined,
          }
        })
      } catch (error) {
        const message =
          error instanceof Error ? error.message : 'Unable to complete the analysis for this operational problem.'

        setContext((prev) => {
          if (!prev || generation !== analysisGenerationRef.current) return prev

          return {
            ...prev,
            state: 'error',
            progress: 100,
            completedAt: new Date(),
            error: message,
            generatedRecommendation: undefined,
          }
        })
      }
    },
    [recommendations],
  )

  const runAnalysisSequence = useCallback(
    (problem: OperationalProblem, generation: number) => {
      let stageIndex = 0

      const advanceStage = () => {
        if (generation !== analysisGenerationRef.current) return

        if (stageIndex < STAGES.length) {
          setContext((prev) => {
            if (!prev || generation !== analysisGenerationRef.current) return prev

            return {
              ...prev,
              state: 'analyzing',
              currentStage: STAGES[stageIndex],
              progress: ((stageIndex + 1) / TOTAL_STAGES) * 100,
              error: undefined,
            }
          })

          stageIndex += 1

          if (stageIndex < STAGES.length) {
            timerRef.current = setTimeout(advanceStage, STAGE_DURATION_MS)
          } else {
            timerRef.current = setTimeout(() => completeAnalysis(generation, problem), 300)
          }
        }
      }

      timerRef.current = setTimeout(advanceStage, 100)
    },
    [completeAnalysis],
  )

  const startAnalysis = useCallback(
    (problem: OperationalProblem) => {
      clearTimer()
      const generation = analysisGenerationRef.current + 1
      analysisGenerationRef.current = generation

      setContext({
        problem,
        state: 'selected',
        currentStage: 'telemetry',
        progress: 0,
        startedAt: new Date(),
        error: undefined,
        generatedRecommendation: undefined,
      })

      runAnalysisSequence(problem, generation)
    },
    [clearTimer, runAnalysisSequence],
  )

  const retryAnalysis = useCallback(() => {
    if (!context?.problem) return
    startAnalysis(context.problem)
  }, [context?.problem, startAnalysis])

  const approveRecommendation = useCallback(() => {
    setContext((prev) => {
      if (!prev) return prev
      return { ...prev, state: 'approved' }
    })
  }, [])

  const rejectRecommendation = useCallback(() => {
    setContext((prev) => {
      if (!prev) return prev
      return { ...prev, state: 'rejected' }
    })
  }, [])

  const returnToProblems = useCallback(() => {
    reset()
  }, [reset])

  useEffect(() => {
    return () => {
      clearTimer()
      analysisGenerationRef.current += 1
    }
  }, [clearTimer])

  return {
    context,
    startAnalysis,
    retryAnalysis,
    approveRecommendation,
    rejectRecommendation,
    returnToProblems,
    reset,
  }
}
