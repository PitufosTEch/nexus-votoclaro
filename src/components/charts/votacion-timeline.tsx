'use client'

import { votacionesDemo } from '@/lib/seed-data'

export function VotacionTimeline({ limit = 6 }: { limit?: number }) {
  const votaciones = votacionesDemo.slice(0, limit)

  return (
    <div className="relative">
      <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200" />
      <div className="space-y-6">
        {votaciones.map((v, i) => {
          const colorDot = v.resultado === 'aprobado' ? 'bg-green-500' : v.resultado === 'rechazado' ? 'bg-red-500' : 'bg-yellow-500'
          return (
            <div key={v.id} className="relative pl-10">
              <div className={`absolute left-2.5 top-1 h-3 w-3 rounded-full ${colorDot} ring-4 ring-white`} />
              <div className="rounded-lg border border-gray-100 bg-white p-4 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-gray-400">{v.boletin}</span>
                  <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                    v.resultado === 'aprobado' ? 'bg-green-100 text-green-800' :
                    v.resultado === 'rechazado' ? 'bg-red-100 text-red-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>{v.resultado}</span>
                </div>
                <p className="mt-1 text-sm font-medium text-gray-900">{v.descripcion}</p>
                <div className="mt-2 flex items-center gap-4 text-xs text-gray-500">
                  <span className="capitalize">{v.camara === 'diputados' ? 'Camara' : 'Senado'}</span>
                  <span>{new Date(v.fecha).toLocaleDateString('es-CL')}</span>
                  <span className="text-green-600">{v.votos_a_favor} a favor</span>
                  <span className="text-red-600">{v.votos_en_contra} en contra</span>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
