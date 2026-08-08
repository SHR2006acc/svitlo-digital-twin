import { FileText } from 'lucide-react'
import { FoundationPage } from '@/components/layout/FoundationPage'

export default function ReportsPage() {
  return (
    <FoundationPage
      title="Reports"
      description="Operational reporting and documentation. This module will generate structured incident reports, infrastructure status summaries, mission outcome logs, and exportable briefings — providing a complete audit trail for emergency operations."
      icon={FileText}
      milestone="Milestone 10 — Reports"
    />
  )
}
