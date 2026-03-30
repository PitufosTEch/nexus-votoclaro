import { ResultadoBadge } from './badge'

interface VotacionCardProps {
  id: number
  boletin: string
  camara: 'diputados' | 'senado'
  fecha: string
  descripcion: string
  resultado: 'aprobado' | 'rechazado' | 'empate'
  votosAFavor: number
  votosEnContra: number
  abstenciones: number
}

export function VotacionCard({ boletin, camara, fecha, descripcion, resultado, votosAFavor, votosEnContra, abstenciones }: VotacionCardProps) {
  const total = votosAFavor + votosEnContra + abstenciones
  const pctFavor = total > 0 ? (votosAFavor / total) * 100 : 0
  const pctContra = total > 0 ? (votosEnContra / total) * 100 : 0

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-gray-400">{boletin}</span>
            <span className="text-xs text-gray-300">|</span>
            <span className="text-xs text-gray-400 capitalize">{camara === 'diputados' ? 'Camara' : 'Senado'}</span>
          </div>
          <p className="mt-1 text-sm font-medium text-gray-900 line-clamp-2">{descripcion}</p>
        </div>
        <ResultadoBadge resultado={resultado} />
      </div>
      <div className="mt-4">
        <div className="flex h-2 overflow-hidden rounded-full bg-gray-100">
          <div className="bg-green-500 transition-all" style={{ width: `${pctFavor}%` }} />
          <div className="bg-red-500 transition-all" style={{ width: `${pctContra}%` }} />
        </div>
        <div className="mt-2 flex justify-between text-xs text-gray-500">
          <span className="text-green-600">{votosAFavor} a favor</span>
          <span className="text-red-600">{votosEnContra} en contra</span>
          <span>{abstenciones} abst.</span>
        </div>
      </div>
      <p className="mt-3 text-xs text-gray-400">{new Date(fecha).toLocaleDateString('es-CL', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
    </div>
  )
}
