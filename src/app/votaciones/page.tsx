export default function VotacionesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900">Votaciones</h1>
      <p className="mt-2 text-gray-600">Historial de votaciones en la Camara de Diputados y el Senado.</p>
      <div className="mt-8 flex flex-wrap gap-4">
        <select className="rounded-md border border-gray-300 px-4 py-2 text-sm">
          <option value="">Ambas camaras</option>
          <option value="diputados">Camara de Diputados</option>
          <option value="senado">Senado</option>
        </select>
      </div>
      <p className="mt-8 text-center text-sm text-gray-400">Conecta Supabase para ver datos reales de votaciones.</p>
    </div>
  )
}
