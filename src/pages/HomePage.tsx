import { Home } from 'lucide-react'
import { FoundationPage } from '@/components/layout/FoundationPage'

export default function HomePage() {
  return (
    <FoundationPage
      title="Home"
      description="The operational command center dashboard. This module will display live KPI cards, AI situation summaries, critical infrastructure status, active missions, and live event timelines — giving Emergency Coordinators a complete operational picture within five seconds."
      icon={Home}
      milestone="Milestone 4 — Dashboard"
    />
  )
}
