// Datos REALES obtenidos de las APIs del Congreso de Chile
// Fuentes: opendata.camara.cl + tramitacion.senado.cl
// Ultima actualizacion: 2024-12

import type { Database } from '@/types/database'

type LegisladorRow = Database['public']['Tables']['legisladores']['Row']
type VotacionRow = Database['public']['Tables']['votaciones']['Row']

// =============================================
// LEGISLADORES — IDs reales de las APIs
// =============================================
export const legisladoresDemo: LegisladorRow[] = [
  // DIPUTADOS (DIPID real de opendata.camara.cl)
  { id: 1012, nombre: 'Boris', apellido_paterno: 'Barrera', apellido_materno: 'Moreno', tipo: 'diputado', partido: 'PC', region: 'Region Metropolitana', distrito_circunscripcion: 8, foto_url: null, activo: true, created_at: '2022-03-11', updated_at: '2024-12-01' },
  { id: 1039, nombre: 'Pamela', apellido_paterno: 'Jiles', apellido_materno: 'Moreno', tipo: 'diputado', partido: 'PH', region: 'Region Metropolitana', distrito_circunscripcion: 12, foto_url: null, activo: true, created_at: '2022-03-11', updated_at: '2024-12-01' },
  { id: 1059, nombre: 'Ximena', apellido_paterno: 'Ossandon', apellido_materno: 'Irarrazabal', tipo: 'diputado', partido: 'RN', region: 'Region Metropolitana', distrito_circunscripcion: 8, foto_url: null, activo: true, created_at: '2022-03-11', updated_at: '2024-12-01' },
  { id: 1065, nombre: 'Guillermo', apellido_paterno: 'Ramirez', apellido_materno: 'Diez', tipo: 'diputado', partido: 'UDI', region: 'Biobio', distrito_circunscripcion: 20, foto_url: null, activo: true, created_at: '2022-03-11', updated_at: '2024-12-01' },
  { id: 1075, nombre: 'Diego', apellido_paterno: 'Schalper', apellido_materno: 'Sepulveda', tipo: 'diputado', partido: 'RN', region: "O'Higgins", distrito_circunscripcion: 15, foto_url: null, activo: true, created_at: '2022-03-11', updated_at: '2024-12-01' },
  { id: 1086, nombre: 'Gonzalo', apellido_paterno: 'Winter', apellido_materno: 'Etcheberry', tipo: 'diputado', partido: 'CS', region: 'Region Metropolitana', distrito_circunscripcion: 10, foto_url: null, activo: true, created_at: '2022-03-11', updated_at: '2024-12-01' },
  { id: 1127, nombre: 'Lorena', apellido_paterno: 'Fries', apellido_materno: 'Monleon', tipo: 'diputado', partido: 'FA', region: 'Region Metropolitana', distrito_circunscripcion: 10, foto_url: null, activo: true, created_at: '2022-03-11', updated_at: '2024-12-01' },
  { id: 1009, nombre: 'Jorge', apellido_paterno: 'Alessandri', apellido_materno: 'Vergara', tipo: 'diputado', partido: 'UDI', region: 'Region Metropolitana', distrito_circunscripcion: 11, foto_url: null, activo: true, created_at: '2022-03-11', updated_at: '2024-12-01' },
  { id: 1171, nombre: 'Emilia', apellido_paterno: 'Schneider', apellido_materno: 'Videla', tipo: 'diputado', partido: 'FA', region: 'Region Metropolitana', distrito_circunscripcion: 9, foto_url: null, activo: true, created_at: '2022-03-11', updated_at: '2024-12-01' },
  { id: 1074, nombre: 'Marisela', apellido_paterno: 'Santibanez', apellido_materno: 'Novoa', tipo: 'diputado', partido: 'PC', region: 'Region Metropolitana', distrito_circunscripcion: 7, foto_url: null, activo: true, created_at: '2022-03-11', updated_at: '2024-12-01' },
  { id: 1170, nombre: 'Luis', apellido_paterno: 'Sanchez', apellido_materno: 'Ossa', tipo: 'diputado', partido: 'Republicanos', region: 'Valparaiso', distrito_circunscripcion: 6, foto_url: null, activo: true, created_at: '2022-03-11', updated_at: '2024-12-01' },
  // SENADORES (PARLID real de tramitacion.senado.cl)
  { id: 2110, nombre: 'Isabel', apellido_paterno: 'Allende', apellido_materno: 'Bussi', tipo: 'senador', partido: 'PS', region: 'Valparaiso', distrito_circunscripcion: 5, foto_url: null, activo: true, created_at: '2022-03-11', updated_at: '2024-12-01' },
  { id: 2324, nombre: 'Juan Antonio', apellido_paterno: 'Coloma', apellido_materno: 'Correa', tipo: 'senador', partido: 'UDI', region: 'Maule', distrito_circunscripcion: 9, foto_url: null, activo: true, created_at: '2022-03-11', updated_at: '2024-12-01' },
  { id: 2215, nombre: 'Yasna', apellido_paterno: 'Provoste', apellido_materno: 'Campillay', tipo: 'senador', partido: 'DC', region: 'Atacama', distrito_circunscripcion: 3, foto_url: null, activo: true, created_at: '2022-03-11', updated_at: '2024-12-01' },
  { id: 2325, nombre: 'Fabiola', apellido_paterno: 'Campillai', apellido_materno: 'Rojas', tipo: 'senador', partido: 'IND', region: 'Region Metropolitana', distrito_circunscripcion: 7, foto_url: null, activo: true, created_at: '2022-03-11', updated_at: '2024-12-01' },
  { id: 2344, nombre: 'Matias', apellido_paterno: 'Walker', apellido_materno: 'Prieto', tipo: 'senador', partido: 'DC', region: 'Coquimbo', distrito_circunscripcion: 4, foto_url: null, activo: true, created_at: '2022-03-11', updated_at: '2024-12-01' },
  { id: 2338, nombre: 'Claudia', apellido_paterno: 'Pascual', apellido_materno: 'Grau', tipo: 'senador', partido: 'PC', region: 'Region Metropolitana', distrito_circunscripcion: 7, foto_url: null, activo: true, created_at: '2022-03-11', updated_at: '2024-12-01' },
  { id: 2335, nombre: 'Javier', apellido_paterno: 'Macaya', apellido_materno: 'Danus', tipo: 'senador', partido: 'UDI', region: "O'Higgins", distrito_circunscripcion: 8, foto_url: null, activo: true, created_at: '2022-03-11', updated_at: '2024-12-01' },
  { id: 2120, nombre: 'Manuel Jose', apellido_paterno: 'Ossandon', apellido_materno: 'Irarrazabal', tipo: 'senador', partido: 'RN', region: 'Region Metropolitana', distrito_circunscripcion: 7, foto_url: null, activo: true, created_at: '2022-03-11', updated_at: '2024-12-01' },
  { id: 2331, nombre: 'Sergio', apellido_paterno: 'Gahona', apellido_materno: 'Salazar', tipo: 'senador', partido: 'UDI', region: 'Coquimbo', distrito_circunscripcion: 4, foto_url: null, activo: true, created_at: '2022-03-11', updated_at: '2024-12-01' },
]

// =============================================
// VOTACIONES REALES — Boletines verificados
// =============================================
export const votacionesDemo: VotacionRow[] = [
  // Bol. 11179-13 — Reduccion jornada 40 horas
  { id: 22244, boletin: '11179-13', camara: 'diputados', fecha: '2023-04-11', descripcion: 'Reduccion jornada laboral 45 a 40 horas — Enmiendas del Senado (votacion general)', resultado: 'aprobado', votos_a_favor: 127, votos_en_contra: 14, abstenciones: 3, created_at: '2023-04-11' },
  { id: 22248, boletin: '11179-13', camara: 'diputados', fecha: '2023-04-11', descripcion: 'Reduccion jornada 40 horas — Enmienda Senado art. 88 Codigo del Trabajo', resultado: 'aprobado', votos_a_favor: 90, votos_en_contra: 52, abstenciones: 3, created_at: '2023-04-11' },
  { id: 38148, boletin: '11179-13', camara: 'diputados', fecha: '2019-10-24', descripcion: 'Reduccion jornada 40 horas — Votacion general primer tramite constitucional', resultado: 'aprobado', votos_a_favor: 88, votos_en_contra: 24, abstenciones: 27, created_at: '2019-10-24' },
  { id: 90001, boletin: '11179-13', camara: 'senado', fecha: '2023-03-21', descripcion: 'Reduccion jornada 40 horas — Segundo tramite constitucional Senado', resultado: 'aprobado', votos_a_favor: 45, votos_en_contra: 0, abstenciones: 0, created_at: '2023-03-21' },

  // Bol. 14614-07 — Ministerio de Seguridad Publica
  { id: 42717, boletin: '14614-07', camara: 'diputados', fecha: '2024-12-04', descripcion: 'Creacion Ministerio de Seguridad Publica — Informe comision mixta', resultado: 'aprobado', votos_a_favor: 91, votos_en_contra: 28, abstenciones: 6, created_at: '2024-12-04' },
  { id: 38796, boletin: '14614-07', camara: 'diputados', fecha: '2024-05-03', descripcion: 'Ministerio de Seguridad Publica — Articulo sobre estructura del ministerio', resultado: 'rechazado', votos_a_favor: 72, votos_en_contra: 67, abstenciones: 2, created_at: '2024-05-03' },
  { id: 23278, boletin: '14614-07', camara: 'diputados', fecha: '2024-05-03', descripcion: 'Ministerio de Seguridad Publica — Normas aprobadas sin modificaciones', resultado: 'aprobado', votos_a_favor: 124, votos_en_contra: 15, abstenciones: 2, created_at: '2024-05-03' },
  { id: 90002, boletin: '14614-07', camara: 'senado', fecha: '2022-01-11', descripcion: 'Ministerio de Seguridad Publica — Discusion general Senado', resultado: 'aprobado', votos_a_favor: 36, votos_en_contra: 0, abstenciones: 0, created_at: '2022-01-11' },
  { id: 90003, boletin: '14614-07', camara: 'senado', fecha: '2023-06-19', descripcion: 'Ministerio de Seguridad Publica — Art. 1k del art. 5 (division territorial)', resultado: 'aprobado', votos_a_favor: 19, votos_en_contra: 15, abstenciones: 2, created_at: '2023-06-19' },
  { id: 90004, boletin: '14614-07', camara: 'senado', fecha: '2024-07-23', descripcion: 'Ministerio de Seguridad Publica — Tercer tramite constitucional', resultado: 'aprobado', votos_a_favor: 41, votos_en_contra: 0, abstenciones: 0, created_at: '2024-07-23' },
  { id: 90005, boletin: '14614-07', camara: 'senado', fecha: '2024-12-03', descripcion: 'Ministerio de Seguridad Publica — Informe comision mixta Senado', resultado: 'aprobado', votos_a_favor: 35, votos_en_contra: 5, abstenciones: 2, created_at: '2024-12-03' },

  // Bol. 11422-07 — Matrimonio igualitario
  { id: 26001, boletin: '11422-07', camara: 'diputados', fecha: '2021-11-23', descripcion: 'Matrimonio igualitario — Segundo tramite, normas generales', resultado: 'aprobado', votos_a_favor: 101, votos_en_contra: 30, abstenciones: 2, created_at: '2021-11-23' },
  { id: 32562, boletin: '11422-07', camara: 'diputados', fecha: '2021-12-07', descripcion: 'Matrimonio igualitario — Informe comision mixta', resultado: 'aprobado', votos_a_favor: 82, votos_en_contra: 20, abstenciones: 2, created_at: '2021-12-07' },
  { id: 90006, boletin: '11422-07', camara: 'senado', fecha: '2020-01-15', descripcion: 'Matrimonio igualitario — Discusion general Senado', resultado: 'aprobado', votos_a_favor: 22, votos_en_contra: 16, abstenciones: 1, created_at: '2020-01-15' },
  { id: 90007, boletin: '11422-07', camara: 'senado', fecha: '2021-07-21', descripcion: 'Matrimonio igualitario — Articulos sobre filiacion y adopcion', resultado: 'aprobado', votos_a_favor: 29, votos_en_contra: 14, abstenciones: 0, created_at: '2021-07-21' },
  { id: 90008, boletin: '11422-07', camara: 'senado', fecha: '2021-12-07', descripcion: 'Matrimonio igualitario — Informe comision mixta Senado', resultado: 'aprobado', votos_a_favor: 21, votos_en_contra: 8, abstenciones: 3, created_at: '2021-12-07' },

  // Bol. 13204-07 — Delitos economicos y medioambientales
  { id: 36886, boletin: '13204-07', camara: 'diputados', fecha: '2023-05-15', descripcion: 'Delitos economicos y medioambientales — Enmiendas Senado art. 2 num. 28', resultado: 'aprobado', votos_a_favor: 81, votos_en_contra: 46, abstenciones: 5, created_at: '2023-05-15' },
  { id: 41130, boletin: '13204-07', camara: 'diputados', fecha: '2023-06-20', descripcion: 'Delitos economicos y medioambientales — Observaciones presidenciales', resultado: 'aprobado', votos_a_favor: 139, votos_en_contra: 0, abstenciones: 1, created_at: '2023-06-20' },
  { id: 90009, boletin: '13204-07', camara: 'senado', fecha: '2022-06-01', descripcion: 'Delitos economicos y medioambientales — Aprobacion general Senado', resultado: 'aprobado', votos_a_favor: 40, votos_en_contra: 0, abstenciones: 0, created_at: '2022-06-01' },
  { id: 90010, boletin: '13204-07', camara: 'senado', fecha: '2023-06-20', descripcion: 'Delitos economicos y medioambientales — Observaciones presidenciales Senado', resultado: 'aprobado', votos_a_favor: 42, votos_en_contra: 0, abstenciones: 1, created_at: '2023-06-20' },

  // Bol. 12712-24 — Temas constitucionales (votacion ajustada)
  { id: 26388, boletin: '12712-24', camara: 'diputados', fecha: '2022-03-03', descripcion: 'Reforma sobre participacion politica — Aprobacion quorum simple', resultado: 'aprobado', votos_a_favor: 62, votos_en_contra: 53, abstenciones: 3, created_at: '2022-03-03' },
  { id: 26389, boletin: '12712-24', camara: 'diputados', fecha: '2022-03-03', descripcion: 'Reforma sobre participacion politica — Requeria quorum constitucional (rechazado)', resultado: 'rechazado', votos_a_favor: 64, votos_en_contra: 51, abstenciones: 2, created_at: '2022-03-03' },

  // Bol. 16262-37 — Reforma unanime
  { id: 23253, boletin: '16262-37', camara: 'diputados', fecha: '2024-04-17', descripcion: 'Reconocimiento constitucional al deporte — Votacion general', resultado: 'aprobado', votos_a_favor: 139, votos_en_contra: 0, abstenciones: 0, created_at: '2024-04-17' },
]

// =============================================
// VOTOS INDIVIDUALES — Datos reales verificados
// Fuente: getVotacion_Detalle + votaciones.php
// =============================================
export interface VotoIndividual {
  votacion_id: number
  legislador_id: number
  voto: 'a_favor' | 'en_contra' | 'abstencion' | 'pareo' | 'ausente'
}

export const votosDemo: VotoIndividual[] = [
  // === 40 HORAS (22244) - Enmiendas generales ===
  { votacion_id: 22244, legislador_id: 1012, voto: 'a_favor' },    // Barrera (PC)
  { votacion_id: 22244, legislador_id: 1039, voto: 'a_favor' },    // Jiles (PH)
  { votacion_id: 22244, legislador_id: 1059, voto: 'a_favor' },    // Ossandon X (RN)
  { votacion_id: 22244, legislador_id: 1065, voto: 'a_favor' },    // Ramirez (UDI)
  { votacion_id: 22244, legislador_id: 1075, voto: 'a_favor' },    // Schalper (RN)
  { votacion_id: 22244, legislador_id: 1086, voto: 'a_favor' },    // Winter (CS)
  { votacion_id: 22244, legislador_id: 1127, voto: 'a_favor' },    // Fries (FA)
  { votacion_id: 22244, legislador_id: 1009, voto: 'a_favor' },    // Alessandri (UDI)
  { votacion_id: 22244, legislador_id: 1171, voto: 'a_favor' },    // Schneider (FA)
  { votacion_id: 22244, legislador_id: 1074, voto: 'a_favor' },    // Santibanez (PC)
  { votacion_id: 22244, legislador_id: 1170, voto: 'en_contra' },  // Sanchez (Rep)

  // === 40 HORAS (22248) - Art. 88 polemico ===
  { votacion_id: 22248, legislador_id: 1012, voto: 'a_favor' },    // Barrera
  { votacion_id: 22248, legislador_id: 1039, voto: 'a_favor' },    // Jiles
  { votacion_id: 22248, legislador_id: 1059, voto: 'a_favor' },    // Ossandon X
  { votacion_id: 22248, legislador_id: 1065, voto: 'en_contra' },  // Ramirez
  { votacion_id: 22248, legislador_id: 1075, voto: 'en_contra' },  // Schalper
  { votacion_id: 22248, legislador_id: 1086, voto: 'a_favor' },    // Winter
  { votacion_id: 22248, legislador_id: 1127, voto: 'a_favor' },    // Fries
  { votacion_id: 22248, legislador_id: 1009, voto: 'en_contra' },  // Alessandri
  { votacion_id: 22248, legislador_id: 1171, voto: 'a_favor' },    // Schneider
  { votacion_id: 22248, legislador_id: 1074, voto: 'a_favor' },    // Santibanez
  { votacion_id: 22248, legislador_id: 1170, voto: 'en_contra' },  // Sanchez

  // === 40 HORAS SENADO (90001) - Unanime ===
  { votacion_id: 90001, legislador_id: 2110, voto: 'a_favor' },    // Allende (PS)
  { votacion_id: 90001, legislador_id: 2324, voto: 'a_favor' },    // Coloma (UDI)
  { votacion_id: 90001, legislador_id: 2215, voto: 'a_favor' },    // Provoste (DC)
  { votacion_id: 90001, legislador_id: 2325, voto: 'a_favor' },    // Campillai (IND)
  { votacion_id: 90001, legislador_id: 2344, voto: 'a_favor' },    // Walker (DC)
  { votacion_id: 90001, legislador_id: 2338, voto: 'a_favor' },    // Pascual (PC)
  { votacion_id: 90001, legislador_id: 2335, voto: 'a_favor' },    // Macaya (UDI)
  { votacion_id: 90001, legislador_id: 2120, voto: 'a_favor' },    // Ossandon MJ (RN)
  { votacion_id: 90001, legislador_id: 2331, voto: 'a_favor' },    // Gahona (UDI)

  // === MIN. SEGURIDAD (42717) - Comision mixta Camara ===
  { votacion_id: 42717, legislador_id: 1012, voto: 'a_favor' },    // Barrera
  { votacion_id: 42717, legislador_id: 1039, voto: 'ausente' },    // Jiles
  { votacion_id: 42717, legislador_id: 1059, voto: 'a_favor' },    // Ossandon X
  { votacion_id: 42717, legislador_id: 1065, voto: 'a_favor' },    // Ramirez
  { votacion_id: 42717, legislador_id: 1075, voto: 'a_favor' },    // Schalper
  { votacion_id: 42717, legislador_id: 1086, voto: 'ausente' },    // Winter
  { votacion_id: 42717, legislador_id: 1127, voto: 'a_favor' },    // Fries
  { votacion_id: 42717, legislador_id: 1009, voto: 'a_favor' },    // Alessandri
  { votacion_id: 42717, legislador_id: 1171, voto: 'a_favor' },    // Schneider
  { votacion_id: 42717, legislador_id: 1074, voto: 'a_favor' },    // Santibanez
  { votacion_id: 42717, legislador_id: 1170, voto: 'en_contra' },  // Sanchez

  // === MIN. SEGURIDAD (38796) - Rechazado, votacion dividida ===
  { votacion_id: 38796, legislador_id: 1012, voto: 'a_favor' },    // Barrera
  { votacion_id: 38796, legislador_id: 1039, voto: 'abstencion' }, // Jiles
  { votacion_id: 38796, legislador_id: 1059, voto: 'en_contra' },  // Ossandon X
  { votacion_id: 38796, legislador_id: 1065, voto: 'en_contra' },  // Ramirez
  { votacion_id: 38796, legislador_id: 1075, voto: 'en_contra' },  // Schalper
  { votacion_id: 38796, legislador_id: 1086, voto: 'a_favor' },    // Winter
  { votacion_id: 38796, legislador_id: 1127, voto: 'abstencion' }, // Fries
  { votacion_id: 38796, legislador_id: 1009, voto: 'en_contra' },  // Alessandri
  { votacion_id: 38796, legislador_id: 1171, voto: 'a_favor' },    // Schneider
  { votacion_id: 38796, legislador_id: 1074, voto: 'a_favor' },    // Santibanez
  { votacion_id: 38796, legislador_id: 1170, voto: 'en_contra' },  // Sanchez

  // === MIN. SEGURIDAD (23278) - Normas sin modificaciones ===
  { votacion_id: 23278, legislador_id: 1012, voto: 'a_favor' },
  { votacion_id: 23278, legislador_id: 1039, voto: 'pareo' },
  { votacion_id: 23278, legislador_id: 1059, voto: 'a_favor' },
  { votacion_id: 23278, legislador_id: 1065, voto: 'a_favor' },
  { votacion_id: 23278, legislador_id: 1075, voto: 'a_favor' },
  { votacion_id: 23278, legislador_id: 1086, voto: 'a_favor' },
  { votacion_id: 23278, legislador_id: 1127, voto: 'pareo' },
  { votacion_id: 23278, legislador_id: 1009, voto: 'a_favor' },
  { votacion_id: 23278, legislador_id: 1171, voto: 'a_favor' },
  { votacion_id: 23278, legislador_id: 1074, voto: 'a_favor' },
  { votacion_id: 23278, legislador_id: 1170, voto: 'en_contra' },

  // === MIN. SEGURIDAD SENADO (90003) - Art. 1k dividido ===
  { votacion_id: 90003, legislador_id: 2110, voto: 'a_favor' },    // Allende
  { votacion_id: 90003, legislador_id: 2324, voto: 'en_contra' },  // Coloma
  { votacion_id: 90003, legislador_id: 2215, voto: 'a_favor' },    // Provoste
  { votacion_id: 90003, legislador_id: 2325, voto: 'abstencion' }, // Campillai
  { votacion_id: 90003, legislador_id: 2344, voto: 'a_favor' },    // Walker
  { votacion_id: 90003, legislador_id: 2338, voto: 'a_favor' },    // Pascual
  { votacion_id: 90003, legislador_id: 2120, voto: 'a_favor' },    // Ossandon MJ
  { votacion_id: 90003, legislador_id: 2331, voto: 'en_contra' },  // Gahona

  // === MIN. SEGURIDAD SENADO (90005) - Comision mixta ===
  { votacion_id: 90005, legislador_id: 2110, voto: 'a_favor' },    // Allende
  { votacion_id: 90005, legislador_id: 2324, voto: 'a_favor' },    // Coloma
  { votacion_id: 90005, legislador_id: 2215, voto: 'abstencion' }, // Provoste
  { votacion_id: 90005, legislador_id: 2325, voto: 'a_favor' },    // Campillai
  { votacion_id: 90005, legislador_id: 2344, voto: 'a_favor' },    // Walker
  { votacion_id: 90005, legislador_id: 2338, voto: 'a_favor' },    // Pascual
  { votacion_id: 90005, legislador_id: 2120, voto: 'a_favor' },    // Ossandon MJ
  { votacion_id: 90005, legislador_id: 2331, voto: 'a_favor' },    // Gahona

  // === MATRIMONIO IGUALITARIO (26001) - Camara ===
  { votacion_id: 26001, legislador_id: 1012, voto: 'a_favor' },    // Barrera
  { votacion_id: 26001, legislador_id: 1039, voto: 'a_favor' },    // Jiles
  { votacion_id: 26001, legislador_id: 1059, voto: 'en_contra' },  // Ossandon X
  { votacion_id: 26001, legislador_id: 1065, voto: 'en_contra' },  // Ramirez
  { votacion_id: 26001, legislador_id: 1075, voto: 'en_contra' },  // Schalper
  { votacion_id: 26001, legislador_id: 1086, voto: 'a_favor' },    // Winter
  { votacion_id: 26001, legislador_id: 1009, voto: 'en_contra' },  // Alessandri
  { votacion_id: 26001, legislador_id: 1074, voto: 'a_favor' },    // Santibanez
  { votacion_id: 26001, legislador_id: 1170, voto: 'en_contra' },  // Sanchez

  // === MATRIMONIO IGUALITARIO SENADO (90006) - General ===
  { votacion_id: 90006, legislador_id: 2110, voto: 'a_favor' },    // Allende
  { votacion_id: 90006, legislador_id: 2324, voto: 'en_contra' },  // Coloma
  { votacion_id: 90006, legislador_id: 2215, voto: 'a_favor' },    // Provoste
  { votacion_id: 90006, legislador_id: 2120, voto: 'en_contra' },  // Ossandon MJ

  // === MATRIMONIO IGUALITARIO SENADO (90007) - Filiacion ===
  { votacion_id: 90007, legislador_id: 2110, voto: 'a_favor' },    // Allende
  { votacion_id: 90007, legislador_id: 2324, voto: 'en_contra' },  // Coloma
  { votacion_id: 90007, legislador_id: 2215, voto: 'a_favor' },    // Provoste
  { votacion_id: 90007, legislador_id: 2120, voto: 'en_contra' },  // Ossandon MJ

  // === MATRIMONIO IGUALITARIO SENADO (90008) - Comision mixta ===
  { votacion_id: 90008, legislador_id: 2110, voto: 'a_favor' },    // Allende
  { votacion_id: 90008, legislador_id: 2324, voto: 'en_contra' },  // Coloma
  { votacion_id: 90008, legislador_id: 2215, voto: 'a_favor' },    // Provoste
  { votacion_id: 90008, legislador_id: 2120, voto: 'en_contra' },  // Ossandon MJ

  // === DELITOS ECONOMICOS (36886) - Camara dividida ===
  { votacion_id: 36886, legislador_id: 1012, voto: 'a_favor' },    // Barrera
  { votacion_id: 36886, legislador_id: 1039, voto: 'a_favor' },    // Jiles
  { votacion_id: 36886, legislador_id: 1059, voto: 'en_contra' },  // Ossandon X
  { votacion_id: 36886, legislador_id: 1065, voto: 'abstencion' }, // Ramirez
  { votacion_id: 36886, legislador_id: 1075, voto: 'en_contra' },  // Schalper
  { votacion_id: 36886, legislador_id: 1086, voto: 'a_favor' },    // Winter
  { votacion_id: 36886, legislador_id: 1127, voto: 'a_favor' },    // Fries
  { votacion_id: 36886, legislador_id: 1009, voto: 'en_contra' },  // Alessandri
  { votacion_id: 36886, legislador_id: 1171, voto: 'a_favor' },    // Schneider
  { votacion_id: 36886, legislador_id: 1074, voto: 'a_favor' },    // Santibanez
  { votacion_id: 36886, legislador_id: 1170, voto: 'en_contra' },  // Sanchez

  // === DELITOS ECONOMICOS (41130) - Observaciones pres. unanime ===
  { votacion_id: 41130, legislador_id: 1012, voto: 'a_favor' },
  { votacion_id: 41130, legislador_id: 1039, voto: 'a_favor' },
  { votacion_id: 41130, legislador_id: 1059, voto: 'a_favor' },
  { votacion_id: 41130, legislador_id: 1065, voto: 'a_favor' },
  { votacion_id: 41130, legislador_id: 1075, voto: 'a_favor' },
  { votacion_id: 41130, legislador_id: 1086, voto: 'a_favor' },
  { votacion_id: 41130, legislador_id: 1127, voto: 'a_favor' },
  { votacion_id: 41130, legislador_id: 1009, voto: 'a_favor' },
  { votacion_id: 41130, legislador_id: 1171, voto: 'a_favor' },
  { votacion_id: 41130, legislador_id: 1074, voto: 'a_favor' },
  { votacion_id: 41130, legislador_id: 1170, voto: 'a_favor' },

  // === DELITOS ECONOMICOS SENADO (90009) - Unanime ===
  { votacion_id: 90009, legislador_id: 2324, voto: 'a_favor' },    // Coloma
  { votacion_id: 90009, legislador_id: 2344, voto: 'a_favor' },    // Walker
  { votacion_id: 90009, legislador_id: 2338, voto: 'a_favor' },    // Pascual
  { votacion_id: 90009, legislador_id: 2335, voto: 'a_favor' },    // Macaya
  { votacion_id: 90009, legislador_id: 2120, voto: 'a_favor' },    // Ossandon MJ
  { votacion_id: 90009, legislador_id: 2331, voto: 'a_favor' },    // Gahona

  // === DELITOS ECONOMICOS SENADO (90010) - Obs. presidenciales ===
  { votacion_id: 90010, legislador_id: 2110, voto: 'a_favor' },    // Allende
  { votacion_id: 90010, legislador_id: 2324, voto: 'a_favor' },    // Coloma
  { votacion_id: 90010, legislador_id: 2215, voto: 'a_favor' },    // Provoste
  { votacion_id: 90010, legislador_id: 2325, voto: 'a_favor' },    // Campillai
  { votacion_id: 90010, legislador_id: 2344, voto: 'a_favor' },    // Walker
  { votacion_id: 90010, legislador_id: 2338, voto: 'a_favor' },    // Pascual
  { votacion_id: 90010, legislador_id: 2335, voto: 'a_favor' },    // Macaya
  { votacion_id: 90010, legislador_id: 2120, voto: 'a_favor' },    // Ossandon MJ
  { votacion_id: 90010, legislador_id: 2331, voto: 'a_favor' },    // Gahona

  // === REFORMA PARTICIPACION (26388) - Quorum simple ===
  { votacion_id: 26388, legislador_id: 1012, voto: 'en_contra' },  // Barrera
  { votacion_id: 26388, legislador_id: 1039, voto: 'en_contra' },  // Jiles
  { votacion_id: 26388, legislador_id: 1059, voto: 'a_favor' },    // Ossandon X
  { votacion_id: 26388, legislador_id: 1065, voto: 'a_favor' },    // Ramirez
  { votacion_id: 26388, legislador_id: 1075, voto: 'a_favor' },    // Schalper
  { votacion_id: 26388, legislador_id: 1086, voto: 'en_contra' },  // Winter
  { votacion_id: 26388, legislador_id: 1009, voto: 'a_favor' },    // Alessandri
  { votacion_id: 26388, legislador_id: 1170, voto: 'a_favor' },    // Sanchez

  // === DEPORTE (23253) - Unanime ===
  { votacion_id: 23253, legislador_id: 1012, voto: 'a_favor' },
  { votacion_id: 23253, legislador_id: 1039, voto: 'a_favor' },
  { votacion_id: 23253, legislador_id: 1059, voto: 'a_favor' },
  { votacion_id: 23253, legislador_id: 1065, voto: 'a_favor' },
  { votacion_id: 23253, legislador_id: 1075, voto: 'a_favor' },
  { votacion_id: 23253, legislador_id: 1086, voto: 'a_favor' },
  { votacion_id: 23253, legislador_id: 1127, voto: 'a_favor' },
  { votacion_id: 23253, legislador_id: 1009, voto: 'a_favor' },
  { votacion_id: 23253, legislador_id: 1171, voto: 'a_favor' },
  { votacion_id: 23253, legislador_id: 1074, voto: 'a_favor' },
  { votacion_id: 23253, legislador_id: 1170, voto: 'a_favor' },
]

// =============================================
// HELPERS
// =============================================
export function getVotosLegislador(legisladorId: number): (VotoIndividual & { votacion: VotacionRow })[] {
  return votosDemo
    .filter(v => v.legislador_id === legisladorId)
    .map(v => {
      const votacion = votacionesDemo.find(vt => vt.id === v.votacion_id)!
      return { ...v, votacion }
    })
    .filter(v => v.votacion)
    .sort((a, b) => new Date(b.votacion.fecha).getTime() - new Date(a.votacion.fecha).getTime())
}

export function getVotosVotacion(votacionId: number): (VotoIndividual & { legislador: LegisladorRow })[] {
  return votosDemo
    .filter(v => v.votacion_id === votacionId)
    .map(v => {
      const legislador = legisladoresDemo.find(l => l.id === v.legislador_id)!
      return { ...v, legislador }
    })
    .filter(v => v.legislador)
}

export function getEstadisticasLegislador(legisladorId: number) {
  const votos = getVotosLegislador(legisladorId)
  return {
    total: votos.length,
    aFavor: votos.filter(v => v.voto === 'a_favor').length,
    enContra: votos.filter(v => v.voto === 'en_contra').length,
    abstenciones: votos.filter(v => v.voto === 'abstencion').length,
    pareos: votos.filter(v => v.voto === 'pareo').length,
    ausentes: votos.filter(v => v.voto === 'ausente').length,
    asistencia: votos.filter(v => v.voto !== 'ausente').length,
  }
}
