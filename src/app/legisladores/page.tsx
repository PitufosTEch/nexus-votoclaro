'use client'

import { useState, useMemo } from 'react'
import { SearchInput } from '@/components/ui/search-input'
import { LegisladorCard } from '@/components/ui/legislador-card'
import { Pagination } from '@/components/ui/pagination'
import { EmptyState } from '@/components/ui/loading'
import { StatsGrid } from '@/components/charts/stats-cards'
import { legisladoresDemo } from '@/lib/seed-data'

const ITEMS_PER_PAGE = 12

export default function LegisladoresPage() {
  const [search, setSearch] = useState('')
  const [tipo, setTipo] = useState('')
  const [partido, setPartido] = useState('')
  const [page, setPage] = useState(1)

  const partidos = useMemo(() => [...new Set(legisladoresDemo.map(l => l.partido))].sort(), [])

  const filtered = useMemo(() => {
    return legisladoresDemo.filter(l => {
      const matchSearch = search === '' || `${l.nombre} ${l.apellido_paterno} ${l.apellido_materno}`.toLowerCase().includes(search.toLowerCase())
      const matchTipo = tipo === '' || l.tipo === tipo
      const matchPartido = partido === '' || l.partido === partido
      return matchSearch && matchTipo && matchPartido
    })
  }, [search, tipo, partido])

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE)
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)

  const diputados = legisladoresDemo.filter(l => l.tipo === 'diputado').length
  const senadores = legisladoresDemo.filter(l => l.tipo === 'senador').length

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900">Legisladores</h1>
      <p className="mt-2 text-gray-600">Directorio de diputados y senadores de Chile.</p>

      <div className="mt-6">
        <StatsGrid stats={[
          { label: 'Total', value: legisladoresDemo.length, color: 'blue' },
          { label: 'Diputados', value: diputados, color: 'green' },
          { label: 'Senadores', value: senadores, color: 'red' },
          { label: 'Partidos', value: partidos.length, color: 'yellow' },
        ]} />
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row">
        <div className="flex-1">
          <SearchInput placeholder="Buscar por nombre..." onSearch={(q) => { setSearch(q); setPage(1) }} />
        </div>
        <select
          value={tipo}
          onChange={(e) => { setTipo(e.target.value); setPage(1) }}
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
        >
          <option value="">Todos los tipos</option>
          <option value="diputado">Diputados</option>
          <option value="senador">Senadores</option>
        </select>
        <select
          value={partido}
          onChange={(e) => { setPartido(e.target.value); setPage(1) }}
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
        >
          <option value="">Todos los partidos</option>
          {partidos.map(p => <option key={p} value={p}>{p}</option>)}
        </select>
      </div>

      {paginated.length === 0 ? (
        <EmptyState title="Sin resultados" description="No se encontraron legisladores con esos filtros." />
      ) : (
        <>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {paginated.map(l => (
              <LegisladorCard
                key={l.id}
                id={l.id}
                nombre={l.nombre}
                apellidoPaterno={l.apellido_paterno}
                apellidoMaterno={l.apellido_materno}
                tipo={l.tipo as 'diputado' | 'senador'}
                partido={l.partido}
                region={l.region}
                fotoUrl={l.foto_url}
              />
            ))}
          </div>
          <div className="mt-8">
            <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
          </div>
        </>
      )}
    </div>
  )
}
