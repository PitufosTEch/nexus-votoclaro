import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <section className="py-20 text-center">
        <h1 className="text-5xl font-bold tracking-tight text-gray-900 sm:text-6xl">
          Nexus <span className="text-primary-600">VotoClaro</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600">
          Transparencia legislativa impulsada por inteligencia artificial.
          Consulta, analiza y compara las votaciones de diputados y senadores de Chile.
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <Link href="/legisladores" className="rounded-md bg-primary-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-primary-500 transition-colors">Ver Legisladores</Link>
          <Link href="/analisis" className="rounded-md border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors">Analizar con IA</Link>
        </div>
      </section>
      <section className="py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="rounded-xl border border-gray-200 bg-white p-8 shadow-sm hover:shadow-md transition-shadow">
            <h3 className="text-lg font-semibold text-gray-900">Votaciones en Tiempo Real</h3>
            <p className="mt-2 text-gray-600">Accede a las votaciones de la Camara de Diputados y el Senado actualizadas desde fuentes oficiales.</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-8 shadow-sm hover:shadow-md transition-shadow">
            <h3 className="text-lg font-semibold text-gray-900">Analisis con IA</h3>
            <p className="mt-2 text-gray-600">Usa inteligencia artificial para entender proyectos de ley, comparar legisladores y descubrir patrones.</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-8 shadow-sm hover:shadow-md transition-shadow">
            <h3 className="text-lg font-semibold text-gray-900">Transparencia Total</h3>
            <p className="mt-2 text-gray-600">Toda la informacion es publica y verificable. Datos abiertos para una democracia mas informada.</p>
          </div>
        </div>
      </section>
      <section className="rounded-2xl bg-primary-900 px-8 py-16 text-center text-white">
        <h2 className="text-3xl font-bold">Datos Legislativos de Chile</h2>
        <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-3">
          <div><p className="text-4xl font-bold">155</p><p className="mt-1 text-primary-200">Diputados</p></div>
          <div><p className="text-4xl font-bold">50</p><p className="mt-1 text-primary-200">Senadores</p></div>
          <div><p className="text-4xl font-bold">--</p><p className="mt-1 text-primary-200">Proyectos Analizados</p></div>
        </div>
      </section>
    </div>
  )
}
