'use client'

import { useParams } from 'next/navigation'
import Link from 'next/link'
import { useMemo } from 'react'
import { PartidoBadge, Badge } from '@/components/ui/badge'
import { VoteBar } from '@/components/charts/vote-bar'
import { StatsGrid } from '@/components/charts/stats-cards'
import { legisladoresDemo, getVotosLegislador, getEstadisticasLegislador } from '@/lib/seed-data'

const votoLabels: Record<string, string> = {
  a_favor: 'A favor', en_contra: 'En contra', abstencion: 'Abstencion', pareo: 'Pareo', ausente: 'Ausente'
}
const votoColors: Record<string, string> = {
  a_favor: 'bg-green-100 text-green-800', en_contra: 'bg-red-100 text-red-800',
  abstencion: 'bg-yellow-100 text-yellow-800', pareo: 'bg-purple-100 text-purple-800', ausente: 'bg-gray-100 text-gray-500'
}

export default function LegisladorDetallePage() {
  const params = useParams()
  const id = Number(params.id)

  const legislador = useMemo(() => legisladoresDemo.find(l => l.id === id), [id])
  const votos = useMemo(() => getVotosLegislador(id), [id])
  const stats = useMemo(() => getEstadisticasLegislador(id), [id])

  if (!legislador) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 text-center">
        <h1 className="text-2xl font-bold text-gray-900">Legislador no encontrado</h1>
        <Link href="/legisladores" className="mt-4 inline-block text-primary-600 hover:underline">Volver al directorio</Link>
      </div>
    )
  }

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
          { label: 'Votaciones', value: stats.total, color: 'blue' },
          { label: 'A favor', value: stats.aFavor, color: 'green' },
          { label: 'En contra', value: stats.enContra, color: 'red' },
          { label: 'Abstenciones', value: stats.abstenciones, color: 'yellow' },
        ]} />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {stats.pareos > 0 && <div className="rounded-lg border border-purple-200 bg-purple-50 p-3 text-center"><p className="text-2xl font-bold text-purple-700">{stats.pareos}</p><p className="text-xs text-purple-600">Pareos</p></div>}
        {stats.ausentes > 0 && <div className="rounded-lg border border-gray-200 bg-gray-50 p-3 text-center"><p className="text-2xl font-bold text-gray-600">{stats.ausentes}</p><p className="text-xs text-gray-500">Ausencias</p></div>}
        <div className="rounded-lg border border-blue-200 bg-blue-50 p-3 text-center"><p className="text-2xl font-bold text-blue-700">{stats.total > 0 ? Math.round((stats.asistencia / stats.total) * 100) : 0}%</p><p className="text-xs text-blue-600">Asistencia</p></div>
      </div>

      <div className="mt-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900">Resumen de votacion</h2>
        <div className="mt-4">
          <VoteBar aFavor={stats.aFavor} enContra={stats.enContra} abstenciones={stats.abstenciones} />
        </div>
      </div>

      <div className="mt-6">
        <h2 className="text-lg font-semibold text-gray-900">Historial de votaciones ({votos.length})</h2>
        <p className="mt-1 text-sm text-gray-500">Datos reales obtenidos de opendata.camara.cl y tramitacion.senado.cl</p>
        {votos.length === 0 ? (
          <p className="mt-4 text-center text-sm text-gray-400">No hay votos registrados para este legislador.</p>
        ) : (
          <div className="mt-4 space-y-3">
            {votos.map(v => (
              <div key={`${v.votacion_id}-${v.legislador_id}`} className="flex items-center justify-between rounded-lg border border-gray-100 bg-white p-4 hover:bg-gray-50 transition-colors">
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-gray-900">{v.votacion.descripcion}</p>
                  <div className="mt-1 flex items-center gap-2 text-xs text-gray-400">
                    <span className="font-mono">{v.votacion.boletin}</span>
                    <span>|</span>
                    <span className="capitalize">{v.votacion.camara === 'diputados' ? 'Camara' : 'Senado'}</span>
                    <span>|</span>
                    <span>{new Date(v.votacion.fecha).toLocaleDateString('es-CL', { year: 'numeric', month: 'short', day: 'numeric' })}</span>
                    <span>|</span>
                    <span className={v.votacion.resultado === 'aprobado' ? 'text-green-500' : v.votacion.resultado === 'rechazado' ? 'text-red-500' : 'text-yellow-500'}>
                      {v.votacion.resultado}
                    </span>
                  </div>
                </div>
                <span className={`ml-4 shrink-0 rounded-full px-3 py-1 text-xs font-medium ${votoColors[v.voto] || votoColors.ausente}`}>
                  {votoLabels[v.voto] || v.voto}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
