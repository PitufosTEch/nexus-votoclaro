'use client'

import { useState, useMemo } from 'react'
import { SearchInput } from '@/components/ui/search-input'
import { VotacionCard } from '@/components/ui/votacion-card'
import { Pagination } from '@/components/ui/pagination'
import { EmptyState } from '@/components/ui/loading'
import { StatsGrid } from '@/components/charts/stats-cards'
import { votacionesDemo } from '@/lib/seed-data'

const ITEMS_PER_PAGE = 8

export default function VotacionesPage() {
  const [search, setSearch] = useState('')
  const [camara, setCamara] = useState('')
  const [resultado, setResultado] = useState('')
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    return votacionesDemo.filter(v => {
      const matchSearch = search === '' || v.descripcion.toLowerCase().includes(search.toLowerCase()) || v.boletin.includes(search)
      const matchCamara = camara === '' || v.camara === camara
      const matchResultado = resultado === '' || v.resultado === resultado
      return matchSearch && matchCamara && matchResultado
    })
  }, [search, camara, resultado])

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE)
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)

  const aprobados = votacionesDemo.filter(v => v.resultado === 'aprobado').length
  const rechazados = votacionesDemo.filter(v => v.resultado === 'rechazado').length
  const empates = votacionesDemo.filter(v => v.resultado === 'empate').length

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900">Votaciones</h1>
      <p className="mt-2 text-gray-600">Historial de votaciones en la Camara de Diputados y el Senado.</p>

      <div className="mt-6">
        <StatsGrid stats={[
          { label: 'Total', value: votacionesDemo.length, color: 'blue' },
          { label: 'Aprobados', value: aprobados, color: 'green' },
          { label: 'Rechazados', value: rechazados, color: 'red' },
          { label: 'Empates', value: empates, color: 'yellow' },
        ]} />
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row">
        <div className="flex-1">
          <SearchInput placeholder="Buscar por descripcion o boletin..." onSearch={(q) => { setSearch(q); setPage(1) }} />
        </div>
        <select
          value={camara}
          onChange={(e) => { setCamara(e.target.value); setPage(1) }}
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
        >
          <option value="">Ambas camaras</option>
          <option value="diputados">Camara de Diputados</option>
          <option value="senado">Senado</option>
        </select>
        <select
          value={resultado}
          onChange={(e) => { setResultado(e.target.value); setPage(1) }}
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
        >
          <option value="">Todos los resultados</option>
          <option value="aprobado">Aprobados</option>
          <option value="rechazado">Rechazados</option>
          <option value="empate">Empates</option>
        </select>
      </div>

      {paginated.length === 0 ? (
        <EmptyState title="Sin resultados" description="No se encontraron votaciones con esos filtros." />
      ) : (
        <>
          <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-2">
            {paginated.map(v => (
              <VotacionCard
                key={v.id}
                id={v.id}
                boletin={v.boletin}
                camara={v.camara as 'diputados' | 'senado'}
                fecha={v.fecha}
                descripcion={v.descripcion}
                resultado={v.resultado as 'aprobado' | 'rechazado' | 'empate'}
                votosAFavor={v.votos_a_favor}
                votosEnContra={v.votos_en_contra}
                abstenciones={v.abstenciones}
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
