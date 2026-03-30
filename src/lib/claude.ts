import Anthropic from '@anthropic-ai/sdk'
import { legisladoresDemo, votacionesDemo } from './seed-data'

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

const SYSTEM_PROMPT = `Eres un analista legislativo experto en el sistema politico chileno. Tu rol es:
1. Analizar votaciones de diputados y senadores de forma objetiva
2. Explicar proyectos de ley en lenguaje simple y accesible
3. Comparar patrones de votacion entre legisladores
4. Identificar tendencias y alianzas politicas basadas en datos
5. Responder preguntas ciudadanas sobre el proceso legislativo chileno

Reglas:
- Se objetivo y basado en datos. No emitas opiniones politicas.
- Cita las fuentes de datos cuando sea posible.
- Usa lenguaje claro y accesible para ciudadanos no expertos.
- Si no tienes datos suficientes, indicalo claramente.
- Responde siempre en espanol.
- Usa formato markdown para estructurar tus respuestas.
- Cuando compares legisladores, usa tablas markdown.`

export interface AnalisisRequest {
  consulta: string
  contexto?: string
  legisladorId?: number
  votacionId?: number
  tipo?: 'general' | 'comparar' | 'legislador' | 'votacion' | 'tendencia'
}

export interface AnalisisResponse {
  respuesta: string
  confianza: 'alta' | 'media' | 'baja'
  fuentesDatos: string[]
  tipoAnalisis: string
}

function buildContext(request: AnalisisRequest): string {
  const parts: string[] = []

  if (request.legisladorId) {
    const leg = legisladoresDemo.find(l => l.id === request.legisladorId)
    if (leg) {
      parts.push(`Legislador consultado: ${leg.nombre} ${leg.apellido_paterno} ${leg.apellido_materno}, ${leg.tipo}, partido ${leg.partido}, region ${leg.region}`)
    }
  }

  if (request.votacionId) {
    const vot = votacionesDemo.find(v => v.id === request.votacionId)
    if (vot) {
      parts.push(`Votacion consultada: ${vot.boletin} - ${vot.descripcion} (${vot.resultado}). A favor: ${vot.votos_a_favor}, En contra: ${vot.votos_en_contra}, Abstenciones: ${vot.abstenciones}`)
    }
  }

  // Contexto general de datos disponibles
  const partidoCount: Record<string, number> = {}
  legisladoresDemo.forEach(l => { partidoCount[l.partido] = (partidoCount[l.partido] || 0) + 1 })
  parts.push(`Base de datos disponible: ${legisladoresDemo.length} legisladores (${legisladoresDemo.filter(l => l.tipo === 'diputado').length} diputados, ${legisladoresDemo.filter(l => l.tipo === 'senador').length} senadores)`)
  parts.push(`Partidos representados: ${Object.entries(partidoCount).map(([p, c]) => `${p}(${c})`).join(', ')}`)
  parts.push(`${votacionesDemo.length} votaciones registradas entre ${votacionesDemo[votacionesDemo.length - 1]?.fecha} y ${votacionesDemo[0]?.fecha}`)

  const aprobados = votacionesDemo.filter(v => v.resultado === 'aprobado').length
  const rechazados = votacionesDemo.filter(v => v.resultado === 'rechazado').length
  parts.push(`Resultados: ${aprobados} aprobadas, ${rechazados} rechazadas, ${votacionesDemo.length - aprobados - rechazados} empates`)

  if (request.contexto) parts.push(request.contexto)

  return parts.join('\n')
}

export async function analizarConsulta(request: AnalisisRequest): Promise<AnalisisResponse> {
  const contexto = buildContext(request)
  const message = `${request.consulta}\n\n--- DATOS DEL SISTEMA ---\n${contexto}`

  const result = await anthropic.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 4096,
    system: SYSTEM_PROMPT,
    messages: [{ role: 'user', content: message }],
  })

  const textContent = result.content.find((c) => c.type === 'text')
  const respuesta = textContent?.text || 'No se pudo generar un analisis.'

  // Determinar confianza basada en si tenemos datos relevantes
  let confianza: 'alta' | 'media' | 'baja' = 'media'
  if (request.legisladorId || request.votacionId) confianza = 'alta'
  if (respuesta.includes('no tengo') || respuesta.includes('no dispongo')) confianza = 'baja'

  return {
    respuesta,
    confianza,
    fuentesDatos: ['API Camara de Diputados', 'API Senado de Chile', 'Base de datos Nexus VotoClaro'],
    tipoAnalisis: request.tipo || 'general',
  }
}

export async function compararLegisladores(ids: number[]): Promise<AnalisisResponse> {
  const legisladores = ids.map(id => legisladoresDemo.find(l => l.id === id)).filter(Boolean)
  if (legisladores.length < 2) {
    return { respuesta: 'Se necesitan al menos 2 legisladores para comparar.', confianza: 'baja', fuentesDatos: [], tipoAnalisis: 'comparar' }
  }

  const nombres = legisladores.map(l => `${l!.nombre} ${l!.apellido_paterno} (${l!.partido})`).join(', ')
  return analizarConsulta({
    consulta: `Compara los siguientes legisladores chilenos en terminos de su perfil politico, partido y posibles tendencias de votacion: ${nombres}`,
    tipo: 'comparar',
  })
}

export async function analizarTendencias(camara?: string): Promise<AnalisisResponse> {
  const filtradas = camara ? votacionesDemo.filter(v => v.camara === camara) : votacionesDemo
  const resumen = filtradas.map(v => `${v.boletin}: ${v.descripcion} → ${v.resultado} (${v.votos_a_favor}/${v.votos_en_contra}/${v.abstenciones})`).join('\n')

  return analizarConsulta({
    consulta: `Analiza las tendencias de votacion en el congreso chileno basandote en estas votaciones:\n${resumen}\n\nIdentifica patrones, temas recurrentes y como se distribuyen los votos.`,
    tipo: 'tendencia',
  })
}
