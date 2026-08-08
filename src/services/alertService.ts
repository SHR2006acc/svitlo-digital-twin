import alertTypesData from '../../mock-data/04-alerts/alert-types.json'
import alertsData from '../../mock-data/04-alerts/alerts.json'
import incidentsData from '../../mock-data/04-alerts/incidents.json'

import type { Alert, AlertType, Incident } from '@/types/alerts'

export const alertService = {
  async getAlerts(): Promise<Alert[]> {
    return alertsData as Alert[]
  },

  async getAlertById(id: string): Promise<Alert | undefined> {
    const list = await this.getAlerts()
    return list.find((item) => item.id === id)
  },

  async getAlertTypes(): Promise<AlertType[]> {
    return alertTypesData as AlertType[]
  },

  async getIncidents(): Promise<Incident[]> {
    return incidentsData as Incident[]
  },

  async getIncidentById(id: string): Promise<Incident | undefined> {
    const list = await this.getIncidents()
    return list.find((item) => item.id === id)
  },
}
