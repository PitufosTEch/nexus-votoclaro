'use client'

import { useState } from 'react'
import { Spinner } from '@/components/ui/loading'
import { legisladoresDemo } from '@/lib/seed-data'

const consultasEjemplo = [
  'Como funciona el proceso legislativo en Chile?',
  'Cuales son los principales proyectos de ley aprobados en 2024?',
  'Que diferencias hay entre la Camara de Diputados y el Senado?',
  'Analiza las tendencias de votacion en temas de seguridad',
  'Como se distribuyen los partidos politicos en el Congreso?',
]

type TipoAnalisis = 'general' | 'comparar' | 'tendencia'

export default function AnalisisPage() {
  const [consulta, setConsulta] = useState('')
  const [tipo, setTipo] = useState<TipoAnalisis>('general')
  const [selectedLegisladores, setSelectedLegisladores] = useState<number[]>([])
  const [camaraTendencia, setCamaraTendencia] = useState('')
  const [resultado, setResultado] = useState<{ respuesta: string; confianza: string; fuentesDatos: string[] } | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleAnalizar() {
    if (tipo === 'general' && !consulta.trim()) return
    if (tipo === 'comparar' && selectedLegisladores.length < 2) return
    setLoading(true)
    setError(null)
    setResultado(null)
    try {
      const body: Record<string, unknown> = { tipo }
      if (tipo === 'general') {
        body.consulta = consulta
      } else if (tipo === 'comparar') {
        body.consulta = 'Comparar legisladores seleccionados'
        body.contexto = JSON.stringify(selectedLegisladores)
      } else if (tipo === 'tendencia') {
        body.consulta = 'Analizar tendencias de votacion'
        body.contexto = camaraTendencia || undefined
      }

      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      if (!response.ok) throw new Error('Error al procesar la consulta')
      const data = await response.json()
      setResultado(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido')
    } finally {
      setLoading(false)
    }
  }

  function toggleLegislador(id: number) {
    setSelectedLegisladores(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : prev.length < 4 ? [...prev, id] : prev
    )
  }

  const confianzaColor = {
    alta: 'bg-green-100 text-green-800',
    media: 'bg-yellow-100 text-yellow-800',
    baja: 'bg-red-100 text-red-800',
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900">Analisis con IA</h1>
      <p className="mt-2 text-gray-600">Haz preguntas sobre legisladores, votaciones y proyectos de ley.</p>

      {/* Tipo de analisis */}
      <div className="mt-8 flex gap-2">
        {([['general', 'Consulta libre'], ['comparar', 'Comparar legisladores'], ['tendencia', 'Tendencias']] as const).map(([t, label]) => (
          <button
            key={t}
            onClick={() => { setTipo(t); setResultado(null); setError(null) }}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              tipo === t ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Consulta general */}
      {tipo === 'general' && (
        <div className="mt-6">
          <textarea
            value={consulta}
            onChange={(e) => setConsulta(e.target.value)}
            placeholder="Escribe tu consulta sobre legislacion chilena..."
            className="w-full rounded-lg border border-gray-300 p-4 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
            rows={4}
            maxLength={2000}
          />
          <div className="mt-2 flex items-center justify-between">
            <span className="text-xs text-gray-400">{consulta.length}/2000</span>
          </div>
          <div className="mt-4">
            <p className="text-xs font-medium text-gray-500">Consultas de ejemplo:</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {consultasEjemplo.map((ej, i) => (
                <button
                  key={i}
                  onClick={() => setConsulta(ej)}
                  className="rounded-full border border-gray-200 bg-white px-3 py-1 text-xs text-gray-600 hover:border-primary-300 hover:text-primary-600 transition-colors"
                >
                  {ej}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Comparar legisladores */}
      {tipo === 'comparar' && (
        <div className="mt-6">
          <p className="text-sm text-gray-600">Selecciona entre 2 y 4 legisladores para comparar:</p>
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {legisladoresDemo.map(l => (
              <button
                key={l.id}
                onClick={() => toggleLegislador(l.id)}
                className={`rounded-lg border p-3 text-left text-sm transition-colors ${
                  selectedLegisladores.includes(l.id)
                    ? 'border-primary-500 bg-primary-50 text-primary-700'
                    : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                }`}
              >
                <span className="font-medium">{l.nombre} {l.apellido_paterno}</span>
                <span className="mt-0.5 block text-xs opacity-60">{l.partido} — {l.tipo}</span>
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-gray-400">{selectedLegisladores.length}/4 seleccionados</p>
        </div>
      )}

      {/* Tendencias */}
      {tipo === 'tendencia' && (
        <div className="mt-6">
          <p className="text-sm text-gray-600">Analiza tendencias de votacion en el Congreso:</p>
          <select
            value={camaraTendencia}
            onChange={(e) => setCamaraTendencia(e.target.value)}
            className="mt-3 rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
          >
            <option value="">Ambas camaras</option>
            <option value="diputados">Camara de Diputados</option>
            <option value="senado">Senado</option>
          </select>
        </div>
      )}

      {/* Boton analizar */}
      <div className="mt-6">
        <button
          onClick={handleAnalizar}
          disabled={loading || (tipo === 'general' && !consulta.trim()) || (tipo === 'comparar' && selectedLegisladores.length < 2)}
          className="rounded-lg bg-primary-600 px-8 py-3 text-sm font-semibold text-white shadow-sm hover:bg-primary-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? 'Analizando...' : tipo === 'comparar' ? 'Comparar' : tipo === 'tendencia' ? 'Analizar tendencias' : 'Analizar'}
        </button>
      </div>

      {/* Loading */}
      {loading && (
        <div className="mt-8">
          <Spinner />
          <p className="text-center text-sm text-gray-400">Claude esta analizando tu consulta...</p>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="mt-6 rounded-lg border border-red-200 bg-red-50 p-4">
          <p className="text-sm font-medium text-red-800">Error</p>
          <p className="mt-1 text-sm text-red-700">{error}</p>
        </div>
      )}

      {/* Resultado */}
      {resultado && (
        <div className="mt-6 space-y-4">
          <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-gray-900">Resultado del analisis</h3>
              <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${confianzaColor[resultado.confianza as keyof typeof confianzaColor] || confianzaColor.media}`}>
                Confianza: {resultado.confianza}
              </span>
            </div>
            <div className="mt-4 prose prose-sm max-w-none text-gray-700 whitespace-pre-wrap">
              {resultado.respuesta}
            </div>
          </div>
          {resultado.fuentesDatos && resultado.fuentesDatos.length > 0 && (
            <div className="rounded-lg border border-gray-100 bg-gray-50 p-4">
              <p className="text-xs font-medium text-gray-500">Fuentes de datos:</p>
              <div className="mt-1 flex flex-wrap gap-2">
                {resultado.fuentesDatos.map((f, i) => (
                  <span key={i} className="rounded-full bg-white border border-gray-200 px-2.5 py-0.5 text-xs text-gray-600">{f}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
