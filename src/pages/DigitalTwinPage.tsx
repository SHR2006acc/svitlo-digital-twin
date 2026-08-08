import { Globe } from 'lucide-react'
import { FoundationPage } from '@/components/layout/FoundationPage'

export default function DigitalTwinPage() {
  return (
    <FoundationPage
      title="Digital Twin"
      description="An interactive, real-time geospatial map of Ukraine's critical infrastructure. This module will render substations, hospitals, shelters, generators, and power lines with live telemetry overlays — enabling coordinators to visualise infrastructure health at a national scale."
      icon={Globe}
      milestone="Milestone 5 — Digital Twin"
    />
  )
}
