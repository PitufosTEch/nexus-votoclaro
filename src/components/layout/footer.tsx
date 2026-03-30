import Link from 'next/link'

export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          <div>
            <Link href="/" className="text-lg font-bold text-gray-900">
              Nexus <span className="text-primary-600">VotoClaro</span>
            </Link>
            <p className="mt-2 text-sm text-gray-500">Transparencia legislativa impulsada por inteligencia artificial para Chile.</p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900">Navegacion</h3>
            <div className="mt-3 flex flex-col gap-2">
              <Link href="/legisladores" className="text-sm text-gray-500 hover:text-primary-600 transition-colors">Legisladores</Link>
              <Link href="/votaciones" className="text-sm text-gray-500 hover:text-primary-600 transition-colors">Votaciones</Link>
              <Link href="/analisis" className="text-sm text-gray-500 hover:text-primary-600 transition-colors">Analisis IA</Link>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900">Fuentes de datos</h3>
            <div className="mt-3 flex flex-col gap-2">
              <span className="text-sm text-gray-500">Camara de Diputados de Chile</span>
              <span className="text-sm text-gray-500">Senado de la Republica</span>
              <span className="text-sm text-gray-500">Biblioteca del Congreso Nacional</span>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-100 pt-6 text-center">
          <p className="text-xs text-gray-400">Datos obtenidos de fuentes oficiales publicas. Este proyecto no tiene afiliacion gubernamental.</p>
          <p className="mt-1 text-xs text-gray-300">Nexus VotoClaro — PitufosTech 2024</p>
        </div>
      </div>
    </footer>
  )
}
