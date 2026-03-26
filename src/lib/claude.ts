import Anthropic from '@anthropic-ai/sdk'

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
- Responde siempre en espanol.`

export interface AnalisisRequest {
  consulta: string
  contexto?: string
  legisladorId?: number
  votacionId?: number
}

export interface AnalisisResponse {
  respuesta: string
  confianza: 'alta' | 'media' | 'baja'
  fuentesDatos: string[]
}

export async function analizarConsulta(request: AnalisisRequest): Promise<AnalisisResponse> {
  let message = request.consulta
  if (request.contexto) message += `\n\nContexto adicional:\n${request.contexto}`
  if (request.legisladorId) message += `\n\nLegislador ID: ${request.legisladorId}`
  if (request.votacionId) message += `\n\nVotacion ID: ${request.votacionId}`

  const result = await anthropic.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 2048,
    system: SYSTEM_PROMPT,
    messages: [{ role: 'user', content: message }],
  })

  const textContent = result.content.find((c) => c.type === 'text')
  return {
    respuesta: textContent?.text || 'No se pudo generar un analisis.',
    confianza: 'media',
    fuentesDatos: ['API Camara de Diputados', 'API Senado de Chile'],
  }
}
