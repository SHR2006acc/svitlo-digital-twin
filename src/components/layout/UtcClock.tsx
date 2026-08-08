import { useEffect, useState } from 'react'
import { Clock } from 'lucide-react'

export function UtcClock() {
  const [timeString, setTimeString] = useState<string>('')

  useEffect(() => {
    const updateClock = () => {
      const now = new Date()
      const hours = String(now.getUTCHours()).padStart(2, '0')
      const minutes = String(now.getUTCMinutes()).padStart(2, '0')
      const seconds = String(now.getUTCSeconds()).padStart(2, '0')
      setTimeString(`${hours}:${minutes}:${seconds} UTC`)
    }

    updateClock()
    const timer = setInterval(updateClock, 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div
      className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-svitlo-card/60 border border-svitlo-border text-xs font-mono text-svitlo-text-secondary"
      aria-label={`Current time ${timeString}`}
    >
      <Clock className="w-3.5 h-3.5 text-svitlo-primary shrink-0" aria-hidden="true" />
      <span className="font-semibold tracking-wider text-svitlo-text-primary">
        {timeString || '00:00:00 UTC'}
      </span>
    </div>
  )
}
