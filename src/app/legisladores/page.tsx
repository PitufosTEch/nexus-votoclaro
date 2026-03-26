export default function LegisladoresPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900">Legisladores</h1>
      <p className="mt-2 text-gray-600">Directorio de diputados y senadores de Chile.</p>
      <div className="mt-8 flex flex-wrap gap-4">
        <select className="rounded-md border border-gray-300 px-4 py-2 text-sm">
          <option value="">Todos los tipos</option>
          <option value="diputado">Diputados</option>
          <option value="senador">Senadores</option>
        </select>
      </div>
      <p className="mt-8 text-center text-sm text-gray-400">Conecta Supabase para ver datos reales de legisladores.</p>
    </div>
  )
}
