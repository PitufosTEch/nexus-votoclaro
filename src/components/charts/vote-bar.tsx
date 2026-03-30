'use client'

interface VoteBarProps {
  aFavor: number
  enContra: number
  abstenciones: number
  showLabels?: boolean
}

export function VoteBar({ aFavor, enContra, abstenciones, showLabels = true }: VoteBarProps) {
  const total = aFavor + enContra + abstenciones
  if (total === 0) return <p className="text-sm text-gray-400">Sin datos de votacion</p>

  const pct = (n: number) => ((n / total) * 100).toFixed(1)

  return (
    <div>
      <div className="flex h-6 overflow-hidden rounded-lg bg-gray-100">
        <div className="flex items-center justify-center bg-green-500 text-xs font-medium text-white transition-all" style={{ width: `${pct(aFavor)}%` }}>
          {aFavor > 0 && total > 10 && aFavor}
        </div>
        <div className="flex items-center justify-center bg-red-500 text-xs font-medium text-white transition-all" style={{ width: `${pct(enContra)}%` }}>
          {enContra > 0 && total > 10 && enContra}
        </div>
        <div className="flex items-center justify-center bg-yellow-400 text-xs font-medium text-gray-700 transition-all" style={{ width: `${pct(abstenciones)}%` }}>
          {abstenciones > 0 && total > 10 && abstenciones}
        </div>
      </div>
      {showLabels && (
        <div className="mt-2 flex gap-4 text-xs">
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-green-500" /> A favor: {aFavor} ({pct(aFavor)}%)</span>
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-red-500" /> En contra: {enContra} ({pct(enContra)}%)</span>
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-yellow-400" /> Abstencion: {abstenciones} ({pct(abstenciones)}%)</span>
        </div>
      )}
    </div>
  )
}
