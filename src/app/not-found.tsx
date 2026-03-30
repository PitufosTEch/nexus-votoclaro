import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <p className="text-7xl font-bold text-primary-600">404</p>
      <h1 className="mt-4 text-2xl font-bold text-gray-900">Pagina no encontrada</h1>
      <p className="mt-2 text-gray-600">La pagina que buscas no existe o fue movida.</p>
      <Link href="/" className="mt-8 rounded-lg bg-primary-600 px-6 py-3 text-sm font-semibold text-white hover:bg-primary-500 transition-colors">
        Volver al inicio
      </Link>
    </div>
  )
}
