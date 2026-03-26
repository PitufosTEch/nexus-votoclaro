'use client'

import { useState } from 'react'

export default function AnalisisPage() {
  const [consulta, setConsulta] = useState('')
  const [resultado, setResultado] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleAnalizar() {
    if (!consulta.trim()) return
    setLoading(true)
    setError(null)
    setResultado(null)
    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ consulta }),
      })
      if (!response.ok) throw new Error('Error al procesar la consulta')
      const data = await response.json()
      setResultado(data.respuesta)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900">Analisis con IA</h1>
      <p className="mt-2 text-gray-600">Haz preguntas sobre legisladores, votaciones y proyectos de ley.</p>
      <div className="mt-8">
        <textarea value={consulta} onChange={(e) => setConsulta(e.target.value)} placeholder="Escribe tu consulta sobre legislacion chilena..." className="w-full rounded-lg border border-gray-300 p-4 text-sm focus:border-primary-500 focus:ring-1 focus:ring-primary-500" rows={4} maxLength={2000} />
        <div className="mt-2 flex items-center justify-between">
          <span className="text-xs text-gray-400">{consulta.length}/2000</span>
          <button onClick={handleAnalizar} disabled={loading || !consulta.trim()} className="rounded-md bg-primary-600 px-6 py-2 text-sm font-semibold text-white hover:bg-primary-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
            {loading ? 'Analizando...' : 'Analizar'}
          </button>
        </div>
      </div>
      {error && <div className="mt-6 rounded-lg border border-red-200 bg-red-50 p-4"><p className="text-sm text-red-700">{error}</p></div>}
      {resultado && <div className="mt-6 rounded-lg border border-gray-200 bg-white p-6 shadow-sm"><h3 className="text-sm font-semibold text-gray-900">Resultado del analisis</h3><div className="mt-3 whitespace-pre-wrap text-sm text-gray-700">{resultado}</div></div>}
    </div>
  )
}
