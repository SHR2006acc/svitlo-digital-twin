export function LiveIndicator() {
  return (
    <div
      className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-svitlo-success/10 border border-svitlo-success/20 text-xs font-semibold text-svitlo-success"
      aria-label="System status LIVE"
    >
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-svitlo-success opacity-75" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-svitlo-success" />
      </span>
      <span className="tracking-widest uppercase text-[10px] font-bold">LIVE</span>
    </div>
  )
}
