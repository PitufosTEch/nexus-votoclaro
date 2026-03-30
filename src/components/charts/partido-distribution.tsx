'use client'

import { useMemo } from 'react'
import { legisladoresDemo } from '@/lib/seed-data'

const partidoColorMap: Record<string, string> = {
  'PC': '#DC2626', 'PS': '#EF4444', 'PPD': '#F87171', 'RD': '#22C55E', 'CS': '#A855F7',
  'FA': '#16A34A', 'PL': '#6366F1', 'DC': '#EAB308', 'RN': '#3B82F6', 'UDI': '#2563EB',
  'Evopoli': '#60A5FA', 'Republicanos': '#EC4899', 'PH': '#F97316', 'IND': '#6B7280',
}

export function PartidoDistribution({ tipo }: { tipo?: 'diputado' | 'senador' }) {
  const data = useMemo(() => {
    const filtered = tipo ? legisladoresDemo.filter(l => l.tipo === tipo) : legisladoresDemo
    const counts: Record<string, number> = {}
    filtered.forEach(l => { counts[l.partido] = (counts[l.partido] || 0) + 1 })
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .map(([partido, count]) => ({ partido, count, pct: (count / filtered.length) * 100 }))
  }, [tipo])

  const total = data.reduce((sum, d) => sum + d.count, 0)

  return (
    <div>
      <div className="flex h-8 overflow-hidden rounded-lg">
        {data.map(d => (
          <div
            key={d.partido}
            className="transition-all hover:opacity-80"
            style={{ width: `${d.pct}%`, backgroundColor: partidoColorMap[d.partido] || '#9CA3AF' }}
            title={`${d.partido}: ${d.count} (${d.pct.toFixed(1)}%)`}
          />
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-3">
        {data.map(d => (
          <div key={d.partido} className="flex items-center gap-1.5 text-xs">
            <div className="h-3 w-3 rounded-sm" style={{ backgroundColor: partidoColorMap[d.partido] || '#9CA3AF' }} />
            <span className="font-medium text-gray-700">{d.partido}</span>
            <span className="text-gray-400">{d.count}</span>
          </div>
        ))}
      </div>
      <p className="mt-2 text-xs text-gray-400">Total: {total} legisladores</p>
    </div>
  )
}
