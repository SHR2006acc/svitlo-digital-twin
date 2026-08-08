import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <main className="status-screen">
      <p className="eyebrow">ROUTE NOT FOUND</p>
      <h1>This operational view is unavailable.</h1>
      <p>Return to the landing page and select an available workspace.</p>
      <Link className="secondary-action" to="/">
        <ArrowLeft aria-hidden="true" size={18} /> Return to landing
      </Link>
    </main>
  )
}
