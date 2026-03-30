import Link from 'next/link'
import { PartidoBadge } from './badge'

interface LegisladorCardProps {
  id: number
  nombre: string
  apellidoPaterno: string
  apellidoMaterno: string
  tipo: 'diputado' | 'senador'
  partido: string
  region: string
  fotoUrl?: string | null
}

export function LegisladorCard({ id, nombre, apellidoPaterno, apellidoMaterno, tipo, partido, region, fotoUrl }: LegisladorCardProps) {
  const initials = `${nombre.charAt(0)}${apellidoPaterno.charAt(0)}`

  return (
    <Link href={`/legisladores/${id}`} className="group block">
      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-all hover:shadow-md hover:border-primary-200">
        <div className="flex items-center gap-4">
          {fotoUrl ? (
            <img src={fotoUrl} alt={`${nombre} ${apellidoPaterno}`} className="h-14 w-14 rounded-full object-cover border-2 border-gray-100" />
          ) : (
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-100 text-primary-700 font-semibold text-lg border-2 border-primary-200">
              {initials}
            </div>
          )}
          <div className="min-w-0 flex-1">
            <h3 className="truncate text-sm font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
              {nombre} {apellidoPaterno} {apellidoMaterno}
            </h3>
            <p className="mt-0.5 text-xs text-gray-500 capitalize">{tipo}</p>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <PartidoBadge partido={partido} />
          <span className="text-xs text-gray-400 truncate ml-2">{region}</span>
        </div>
      </div>
    </Link>
  )
}
