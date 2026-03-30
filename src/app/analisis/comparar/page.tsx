'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { legisladoresDemo } from '@/lib/seed-data'
import { PartidoBadge } from '@/components/ui/badge'
import { VoteBar } from '@/components/charts/vote-bar'
import { Spinner } from '@/components/ui/loading'

export default function CompararPage() {
  const [selected, setSelected] = useState<number[]>([])
  const [resultado, setResultado] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const selectedData = useMemo(
    () => selected.map(id => legisladoresDemo.find(l => l.id === id)).filter(Boolean),
    [selected]
  )

  function toggle(id: number) {
    setSelected(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : prev.length < 4 ? [...prev, id] : prev
    )
    setResultado(null)
  }

  async function handleComparar() {
    if (selected.length < 2) return
    setLoading(true)
    setResultado(null)
    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ consulta: 'Comparar legisladores', tipo: 'comparar', contexto: JSON.stringify(selected) }),
      })
      const data = await response.json()
      setResultado(data.respuesta)
    } catch {
      setResultado('Error al comparar legisladores.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <Link href="/analisis" className="text-sm text-primary-600 hover:underline">← Volver a Analisis</Link>
      <h1 className="mt-4 text-3xl font-bold text-gray-900">Comparar Legisladores</h1>
      <p className="mt-2 text-gray-600">Selecciona entre 2 y 4 legisladores para una comparacion detallada con IA.</p>

      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-5">
        {legisladoresDemo.map(l => (
          <button
            key={l.id}
            onClick={() => toggle(l.id)}
            className={`rounded-xl border p-4 text-left transition-all ${
              selected.includes(l.id)
                ? 'border-primary-500 bg-primary-50 ring-1 ring-primary-500'
                : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
            }`}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-100 text-sm font-bold text-primary-700">
              {l.nombre.charAt(0)}{l.apellido_paterno.charAt(0)}
            </div>
            <p className="mt-2 text-sm font-medium text-gray-900 truncate">{l.nombre} {l.apellido_paterno}</p>
            <p className="text-xs text-gray-500 capitalize">{l.tipo}</p>
            <div className="mt-1"><PartidoBadge partido={l.partido} /></div>
          </button>
        ))}
      </div>

      {selected.length > 0 && (
        <div className="mt-8 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900">Seleccionados ({selected.length}/4)</h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {selectedData.map(l => l && (
              <div key={l.id} className="flex items-center gap-3 rounded-lg border border-primary-100 bg-primary-50 p-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-200 text-sm font-bold text-primary-800">
                  {l.nombre.charAt(0)}{l.apellido_paterno.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{l.nombre} {l.apellido_paterno} {l.apellido_materno}</p>
                  <p className="text-xs text-gray-500">{l.partido} — {l.region}</p>
                </div>
                <button onClick={() => toggle(l.id)} className="ml-auto text-gray-400 hover:text-red-500">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
            ))}
          </div>
          <button
            onClick={handleComparar}
            disabled={loading || selected.length < 2}
            className="mt-4 rounded-lg bg-primary-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-primary-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Comparando...' : 'Comparar con IA'}
          </button>
        </div>
      )}

      {loading && <Spinner />}

      {resultado && (
        <div className="mt-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900">Resultado de la comparacion</h2>
          <div className="mt-4 whitespace-pre-wrap text-sm text-gray-700">{resultado}</div>
        </div>
      )}
    </div>
  )
}
