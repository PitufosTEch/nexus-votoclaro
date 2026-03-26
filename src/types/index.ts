export type { Database } from './database'

export interface Legislador {
  id: number; nombre: string; apellidoPaterno: string; apellidoMaterno: string
  tipo: 'diputado' | 'senador'; partido: string; region: string
  distritoCircunscripcion: number; fotoUrl?: string; activo: boolean
}

export interface Votacion {
  id: number; boletin: string; camara: 'diputados' | 'senado'; fecha: string
  descripcion: string; resultado: 'aprobado' | 'rechazado' | 'empate'
  votosAFavor: number; votosEnContra: number; abstenciones: number
}

export interface Voto {
  id: number; votacionId: number; legisladorId: number
  voto: 'a_favor' | 'en_contra' | 'abstencion' | 'pareo' | 'ausente'
}

export interface ProyectoDeLey {
  id: number; boletin: string; titulo: string; descripcion?: string
  estado: string; fechaIngreso: string; camaraOrigen: 'diputados' | 'senado'; urlFuente?: string
}
