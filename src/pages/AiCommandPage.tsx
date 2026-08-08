import { Cpu } from 'lucide-react'
import { FoundationPage } from '@/components/layout/FoundationPage'

export default function AiCommandPage() {
  return (
    <FoundationPage
      title="AI Command"
      description="The AI-driven decision support module. This module will surface prioritised recommendations, risk assessments, predictive failure alerts, and confidence-scored operational actions — enabling coordinators to act faster with AI-augmented intelligence."
      icon={Cpu}
      milestone="Milestone 6 — AI Command"
    />
  )
}
