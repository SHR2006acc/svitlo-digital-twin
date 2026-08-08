import { ArrowRight, ShieldAlert } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function LandingPage() {
  return (
    <main className="landing-page min-h-screen">
      <div className="landing-grid" aria-hidden="true" />
      <section className="landing-content">
        <div className="brand-lockup" aria-label="SVITLO">
          <span className="brand-mark">
            <ShieldAlert aria-hidden="true" size={24} />
          </span>
          <span>SVITLO</span>
        </div>
        <p className="eyebrow">AI-POWERED DIGITAL TWIN</p>
        <h1>Emergency operations, illuminated by intelligence.</h1>
        <p className="landing-copy">
          The command center foundation is ready. Operational modules will be introduced in
          successive, validated milestones.
        </p>
        <Link className="primary-action" to="/dashboard">
          Enter Command Center <ArrowRight aria-hidden="true" size={18} />
        </Link>
      </section>
    </main>
  )
}
