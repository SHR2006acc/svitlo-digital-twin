import { AlertTriangle } from 'lucide-react'
import { FoundationPage } from '@/components/layout/FoundationPage'

export default function AlertsPage() {
  return (
    <FoundationPage
      title="Alerts"
      description="Critical alerts and incident management. This module will display active alerts by severity, enable coordinators to acknowledge and escalate incidents, and surface predictive failure warnings before they become critical — protecting lives and infrastructure."
      icon={AlertTriangle}
      milestone="Milestone 11 — Alerts"
    />
  )
}
