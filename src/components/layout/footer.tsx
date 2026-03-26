import Link from 'next/link'

export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-gray-500">Nexus VotoClaro — Transparencia legislativa para Chile</p>
          <div className="flex gap-6">
            <Link href="/legisladores" className="text-sm text-gray-500 hover:text-gray-700">Legisladores</Link>
            <Link href="/votaciones" className="text-sm text-gray-500 hover:text-gray-700">Votaciones</Link>
            <Link href="/analisis" className="text-sm text-gray-500 hover:text-gray-700">Analisis IA</Link>
          </div>
        </div>
        <p className="mt-4 text-center text-xs text-gray-400">Datos obtenidos de fuentes oficiales publicas. Este proyecto no tiene afiliacion gubernamental.</p>
      </div>
    </footer>
  )
}
