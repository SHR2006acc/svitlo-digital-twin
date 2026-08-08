import { ArrowLeft, Construction } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function DashboardFoundationPage() {
  return (
    <main className="status-screen">
      <Construction aria-hidden="true" className="status-icon" size={40} />
      <p className="eyebrow">SIMULATION MODE</p>
      <h1>Command center foundation complete.</h1>
      <p>
        Shared data services, the application shell, and operational modules will be introduced in
        the following milestones.
      </p>
      <Link className="secondary-action" to="/">
        <ArrowLeft aria-hidden="true" size={18} /> Return to landing
      </Link>
    </main>
  )
}
