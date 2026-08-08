import { Zap } from 'lucide-react'
import { FoundationPage } from '@/components/layout/FoundationPage'

export default function InfrastructurePage() {
  return (
    <FoundationPage
      title="Infrastructure"
      description="Critical infrastructure inventory and operational status. This module will display hospitals, substations, shelters, water stations, generators, and batteries — with live power levels, occupancy, maintenance status, and risk priority scoring."
      icon={Zap}
      milestone="Milestone 8 — Infrastructure"
    />
  )
}
