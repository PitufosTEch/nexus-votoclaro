const BASE_URL = process.env.SENADO_API_BASE_URL || 'https://www.senado.cl/appsenado'

export interface Senador {
  id: number; nombre: string; apellidoPaterno: string; apellidoMaterno: string
  partido: string; region: string; circunscripcion: number; foto?: string
}

export interface VotacionSenado {
  id: number; boletin: string; fecha: string; descripcion: string
  resultado: 'aprobado' | 'rechazado' | 'empate'
  votosAFavor: number; votosEnContra: number; abstenciones: number
  detalleVotos: { senadorId: number; nombre: string; voto: 'a_favor' | 'en_contra' | 'abstencion' | 'pareo' | 'ausente' }[]
}

export async function fetchSenadores(): Promise<Senador[]> {
  try {
    const response = await fetch(`${BASE_URL}/index.php?mo=senadores&ac=listado`, { next: { revalidate: 86400 } })
    if (!response.ok) throw new Error(`Error: ${response.status}`)
    return await response.json()
  } catch (error) { console.error('Error al obtener senadores:', error); return [] }
}

export async function fetchVotacionesSenado(page = 1, limit = 20): Promise<VotacionSenado[]> {
  try {
    const response = await fetch(`${BASE_URL}/index.php?mo=votaciones&ac=listado&page=${page}&limit=${limit}`, { next: { revalidate: 3600 } })
    if (!response.ok) throw new Error(`Error: ${response.status}`)
    return await response.json()
  } catch (error) { console.error('Error al obtener votaciones del Senado:', error); return [] }
}
