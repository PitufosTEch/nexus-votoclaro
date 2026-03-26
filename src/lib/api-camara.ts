const BASE_URL = process.env.CAMARA_API_BASE_URL || 'https://www.camara.cl'

export interface Diputado {
  id: number; nombre: string; apellidoPaterno: string; apellidoMaterno: string
  partido: string; region: string; distrito: number; foto?: string
}

export interface VotacionCamara {
  id: number; boletin: string; fecha: string; descripcion: string
  resultado: 'aprobado' | 'rechazado' | 'empate'
  votosAFavor: number; votosEnContra: number; abstenciones: number
  detalleVotos: { diputadoId: number; nombre: string; voto: 'a_favor' | 'en_contra' | 'abstencion' | 'ausente' }[]
}

export async function fetchDiputados(): Promise<Diputado[]> {
  try {
    const response = await fetch(`${BASE_URL}/legislacion/ProyectosDeLey/diputados`, { next: { revalidate: 86400 } })
    if (!response.ok) throw new Error(`Error: ${response.status}`)
    return await response.json()
  } catch (error) { console.error('Error al obtener diputados:', error); return [] }
}

export async function fetchVotacionesCamara(page = 1, limit = 20): Promise<VotacionCamara[]> {
  try {
    const response = await fetch(`${BASE_URL}/legislacion/ProyectosDeLey/votaciones?page=${page}&limit=${limit}`, { next: { revalidate: 3600 } })
    if (!response.ok) throw new Error(`Error: ${response.status}`)
    return await response.json()
  } catch (error) { console.error('Error al obtener votaciones:', error); return [] }
}
