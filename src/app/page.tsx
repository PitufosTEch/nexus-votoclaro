import Link from 'next/link'
import { legisladoresDemo, votacionesDemo } from '@/lib/seed-data'

export default function HomePage() {
  const diputados = legisladoresDemo.filter(l => l.tipo === 'diputado').length
  const senadores = legisladoresDemo.filter(l => l.tipo === 'senador').length
  const ultimasVotaciones = votacionesDemo.slice(0, 3)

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
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary-100">
              <svg className="h-5 w-5 text-primary-600" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" /></svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Votaciones en Tiempo Real</h3>
            <p className="mt-2 text-gray-600">Accede a las votaciones de la Camara de Diputados y el Senado actualizadas desde fuentes oficiales.</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-8 shadow-sm hover:shadow-md transition-shadow">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-accent-100">
              <svg className="h-5 w-5 text-accent-600" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" /></svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Analisis con IA</h3>
            <p className="mt-2 text-gray-600">Usa inteligencia artificial para entender proyectos de ley, comparar legisladores y descubrir patrones.</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-8 shadow-sm hover:shadow-md transition-shadow">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-green-100">
              <svg className="h-5 w-5 text-green-600" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Transparencia Total</h3>
            <p className="mt-2 text-gray-600">Toda la informacion es publica y verificable. Datos abiertos para una democracia mas informada.</p>
          </div>
        </div>
      </section>

      <section className="rounded-2xl bg-primary-900 px-8 py-16 text-center text-white">
        <h2 className="text-3xl font-bold">Datos Legislativos de Chile</h2>
        <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-4">
          <div><p className="text-4xl font-bold">{diputados}</p><p className="mt-1 text-primary-200">Diputados</p></div>
          <div><p className="text-4xl font-bold">{senadores}</p><p className="mt-1 text-primary-200">Senadores</p></div>
          <div><p className="text-4xl font-bold">{votacionesDemo.length}</p><p className="mt-1 text-primary-200">Votaciones</p></div>
          <div><p className="text-4xl font-bold">{new Set(legisladoresDemo.map(l => l.partido)).size}</p><p className="mt-1 text-primary-200">Partidos</p></div>
        </div>
      </section>

      <section className="py-16">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">Ultimas votaciones</h2>
          <Link href="/votaciones" className="text-sm font-medium text-primary-600 hover:underline">Ver todas →</Link>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {ultimasVotaciones.map(v => (
            <div key={v.id} className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-gray-400">{v.boletin}</span>
                <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                  v.resultado === 'aprobado' ? 'bg-green-100 text-green-800' :
                  v.resultado === 'rechazado' ? 'bg-red-100 text-red-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>{v.resultado}</span>
              </div>
              <p className="mt-2 text-sm font-medium text-gray-900 line-clamp-2">{v.descripcion}</p>
              <div className="mt-3 flex h-1.5 overflow-hidden rounded-full bg-gray-100">
                <div className="bg-green-500" style={{ width: `${(v.votos_a_favor / (v.votos_a_favor + v.votos_en_contra + v.abstenciones)) * 100}%` }} />
                <div className="bg-red-500" style={{ width: `${(v.votos_en_contra / (v.votos_a_favor + v.votos_en_contra + v.abstenciones)) * 100}%` }} />
              </div>
              <p className="mt-2 text-xs text-gray-400">{new Date(v.fecha).toLocaleDateString('es-CL', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
