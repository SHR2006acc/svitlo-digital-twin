import { Settings } from 'lucide-react'
import { FoundationPage } from '@/components/layout/FoundationPage'

export default function SettingsPage() {
  return (
    <FoundationPage
      title="Settings"
      description="Platform configuration and preferences. This module will provide simulation control, notification thresholds, user preferences, data source configuration, and operational parameter management for the SVITLO command center."
      icon={Settings}
      milestone="Milestone 12 — Settings"
    />
  )
}
