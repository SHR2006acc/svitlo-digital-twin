export interface TelemetryRecord {
  id: string
  assetId: string
  assetType: string
  cityId: string
  cityName: string
  timestamp: string
  currentPowerConsumptionKW?: number | null
  currentPowerProductionKW?: number | null
  gridVoltageKV?: number | null
  gridFrequencyHz?: number | null
  powerFactor?: number | null
  loadPercentage?: number | null
  batteryPercentage?: number | null
  batteryTemperature?: number | null
  batteryHealth?: number | null
  chargingState?: string | null
  remainingBatteryHours?: number | null
  fuelPercentage?: number | null
  fuelConsumptionRate?: number | null
  estimatedRuntimeHours?: number | null
  temperature?: number | null
  humidity?: number | null
  airQuality?: number | null
  occupancyCount?: number | null
  waterPressurePSI?: number | null
  waterFlowRateLPM?: number | null
}

export interface TelemetryRuleConfig {
  updateIntervalSeconds?: number
  minimumValue?: number
  maximumValue?: number
  randomVariationPercentage?: number
  healthDecayRate?: number
  riskIncreaseRate?: number
  failureProbability?: number
  recoveryRate?: number
  criticalThreshold?: number
  warningThreshold?: number
  simulationMode?: string
  [key: string]: unknown
}

export interface AiTriggerRule {
  condition: string
  recommendedAction: string
  priority: string
  estimatedResponseTime: number
}

export interface TelemetrySimulationSettings {
  simulationTickSeconds?: number
  telemetryRefreshSeconds?: number
  defaultInterpolation?: string
  movementInterpolation?: string
  predictionWindowHours?: number
  maximumPredictionHours?: number
  randomSeed?: number
  weatherEnabled?: boolean
  dayNightCycleEnabled?: boolean
  autoMissionGeneration?: boolean
  autoAlertGeneration?: boolean
}

export type TelemetryRulesMap = Record<
  string,
  TelemetryRuleConfig | AiTriggerRule[] | TelemetrySimulationSettings | unknown
>
