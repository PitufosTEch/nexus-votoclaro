'use client'

import { useParams } from 'next/navigation'
import Link from 'next/link'
import { useMemo } from 'react'
import { PartidoBadge, Badge } from '@/components/ui/badge'
import { VoteBar } from '@/components/charts/vote-bar'
import { StatsGrid } from '@/components/charts/stats-cards'
import { legisladoresDemo, votacionesDemo } from '@/lib/seed-data'

export default function LegisladorDetallePage() {
  const params = useParams()
  const id = Number(params.id)

  const legislador = useMemo(() => legisladoresDemo.find(l => l.id === id), [id])

  // Simular historial de votos para este legislador
  const votosSimulados = useMemo(() => {
    if (!legislador) return []
    return votacionesDemo.map((v, i) => ({
      ...v,
      voto: ['a_favor', 'en_contra', 'abstencion', 'a_favor', 'a_favor', 'a_favor', 'en_contra', 'a_favor', 'abstencion', 'a_favor', 'en_contra', 'a_favor'][i] || 'a_favor'
    }))
  }, [legislador])

  if (!legislador) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 text-center">
        <h1 className="text-2xl font-bold text-gray-900">Legislador no encontrado</h1>
        <Link href="/legisladores" className="mt-4 inline-block text-primary-600 hover:underline">Volver al directorio</Link>
      </div>
    )
  }

  const aFavor = votosSimulados.filter(v => v.voto === 'a_favor').length
  const enContra = votosSimulados.filter(v => v.voto === 'en_contra').length
  const abstenciones = votosSimulados.filter(v => v.voto === 'abstencion').length
  const initials = `${legislador.nombre.charAt(0)}${legislador.apellido_paterno.charAt(0)}`

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Link href="/legisladores" className="text-sm text-primary-600 hover:underline">← Volver al directorio</Link>

      <div className="mt-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-6">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary-100 text-primary-700 text-2xl font-bold border-2 border-primary-200">
            {initials}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {legislador.nombre} {legislador.apellido_paterno} {legislador.apellido_materno}
            </h1>
            <div className="mt-2 flex items-center gap-3">
              <Badge text={legislador.tipo === 'diputado' ? 'Diputado/a' : 'Senador/a'} color="blue" />
              <PartidoBadge partido={legislador.partido} />
            </div>
            <p className="mt-2 text-sm text-gray-500">
              {legislador.region} — {legislador.tipo === 'diputado' ? 'Distrito' : 'Circunscripcion'} {legislador.distrito_circunscripcion}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <StatsGrid stats={[
          { label: 'Votaciones', value: votosSimulados.length, color: 'blue' },
          { label: 'A favor', value: aFavor, color: 'green' },
          { label: 'En contra', value: enContra, color: 'red' },
          { label: 'Abstenciones', value: abstenciones, color: 'yellow' },
        ]} />
      </div>

      <div className="mt-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900">Resumen de votacion</h2>
        <div className="mt-4">
          <VoteBar aFavor={aFavor} enContra={enContra} abstenciones={abstenciones} />
        </div>
      </div>

      <div className="mt-6">
        <h2 className="text-lg font-semibold text-gray-900">Historial de votaciones</h2>
        <div className="mt-4 space-y-3">
          {votosSimulados.map(v => (
            <div key={v.id} className="flex items-center justify-between rounded-lg border border-gray-100 bg-white p-4 hover:bg-gray-50 transition-colors">
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-gray-900">{v.descripcion}</p>
                <div className="mt-1 flex items-center gap-2 text-xs text-gray-400">
                  <span className="font-mono">{v.boletin}</span>
                  <span>|</span>
                  <span>{new Date(v.fecha).toLocaleDateString('es-CL')}</span>
                </div>
              </div>
              <span className={`ml-4 rounded-full px-3 py-1 text-xs font-medium ${
                v.voto === 'a_favor' ? 'bg-green-100 text-green-800' :
                v.voto === 'en_contra' ? 'bg-red-100 text-red-800' :
                'bg-yellow-100 text-yellow-800'
              }`}>
                {v.voto === 'a_favor' ? 'A favor' : v.voto === 'en_contra' ? 'En contra' : 'Abstencion'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
