import telemetryData from '../../mock-data/03-telemetry/Telemetry.json'
import telemetryRulesData from '../../mock-data/03-telemetry/telemetry-rules.json'

import type { TelemetryRecord, TelemetryRulesMap } from '@/types/telemetry'

export const telemetryService = {
  async getTelemetryRecords(): Promise<TelemetryRecord[]> {
    return telemetryData as TelemetryRecord[]
  },

  async getTelemetryByAssetId(assetId: string): Promise<TelemetryRecord[]> {
    const records = await this.getTelemetryRecords()
    return records.filter((r) => r.assetId === assetId)
  },

  async getLatestTelemetryForAsset(assetId: string): Promise<TelemetryRecord | undefined> {
    const records = await this.getTelemetryByAssetId(assetId)
    if (records.length === 0) return undefined
    return records.reduce((latest, current) =>
      new Date(current.timestamp) > new Date(latest.timestamp) ? current : latest,
    )
  },

  async getTelemetryRules(): Promise<TelemetryRulesMap> {
    return telemetryRulesData as TelemetryRulesMap
  },
}
