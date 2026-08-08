export function RouteFallback() {
  return (
    <main className="status-screen" aria-busy="true" aria-live="polite">
      <p className="eyebrow">SVITLO</p>
      <h1>Preparing the operational workspace</h1>
      <p>Loading the requested module.</p>
    </main>
  )
}
