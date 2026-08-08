import { Compass } from 'lucide-react'
import { FoundationPage } from '@/components/layout/FoundationPage'

export default function MissionsPage() {
  return (
    <FoundationPage
      title="Missions"
      description="Emergency mission management and coordination. This module will enable coordinators to create, assign, and track field missions — dispatching generators, fuel trucks, and response teams to critical sites with real-time status and ETA tracking."
      icon={Compass}
      milestone="Milestone 7 — Missions"
    />
  )
}
