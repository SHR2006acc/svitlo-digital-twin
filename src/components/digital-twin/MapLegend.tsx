import { Info } from 'lucide-react'

export function MapLegend() {
  return (
    <div className="bg-svitlo-card/90 backdrop-blur-md border border-svitlo-border rounded-xl p-3 shadow-glow text-svitlo-text-primary text-xs w-64">
      <div className="flex items-center gap-1.5 font-bold text-svitlo-text-primary mb-2 pb-1.5 border-b border-svitlo-border/60">
        <Info className="w-3.5 h-3.5 text-svitlo-primary" aria-hidden="true" />
        <span>Operational Legend</span>
      </div>

      <div className="space-y-2.5 text-[11px]">
        {/* Infrastructure / resource status colours */}
        <div>
          <div className="text-[10px] font-bold text-svitlo-text-muted uppercase tracking-wider mb-1.5">
            Infrastructure Status
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-svitlo-success shadow-sm shrink-0" />
              <span className="text-svitlo-text-secondary">Operational</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-svitlo-warning shadow-sm shrink-0" />
              <span className="text-svitlo-text-secondary">Warning / Watch</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-svitlo-critical shadow-sm animate-pulse shrink-0" />
              <span className="text-svitlo-text-secondary">Critical Failure</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-svitlo-text-muted/60 shadow-sm shrink-0" />
              <span className="text-svitlo-text-secondary">Offline / Disabled</span>
            </div>
          </div>
        </div>

        {/* Alert severity colours — pulsing rings match marker appearance */}
        <div className="pt-1.5 border-t border-svitlo-border/40">
          <div className="text-[10px] font-bold text-svitlo-text-muted uppercase tracking-wider mb-1.5">
            🚨 Alert Severity
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="relative flex items-center justify-center w-4 h-4 shrink-0" aria-hidden="true">
                <span className="absolute inset-0 rounded-full border border-[#EF4444] animate-ping opacity-60" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
              </span>
              <span className="text-svitlo-text-secondary">Critical — immediate action</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="relative flex items-center justify-center w-4 h-4 shrink-0" aria-hidden="true">
                <span className="absolute inset-0 rounded-full border border-[#F59E0B] animate-ping opacity-60" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
              </span>
              <span className="text-svitlo-text-secondary">High / Medium — monitor</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="relative flex items-center justify-center w-4 h-4 shrink-0" aria-hidden="true">
                <span className="absolute inset-0 rounded-full border border-[#D4AF37] animate-ping opacity-60" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#D4AF37]" />
              </span>
              <span className="text-svitlo-text-secondary">Low — informational</span>
            </div>
          </div>
        </div>

        {/* Map symbol key */}
        <div className="pt-1.5 border-t border-svitlo-border/40">
          <div className="text-[10px] font-bold text-svitlo-text-muted uppercase tracking-wider mb-1.5">
            Key Symbols
          </div>
          <div className="grid grid-cols-2 gap-y-1 text-svitlo-text-secondary">
            <span>🏢 City Center</span>
            <span>⚡ Power Plant</span>
            <span>🔌 Substation</span>
            <span>🏥 Hospital</span>
            <span>🛡️ Shelter</span>
            <span>⚙️ Generator</span>
            <span>🔋 Battery Unit</span>
            <span>🚛 Fuel Logistics</span>
            <span>🔧 Repair Team</span>
            <span>📦 Warehouse</span>
            <span>🚨 Active Alert</span>
          </div>
        </div>
      </div>
    </div>
  )
}
