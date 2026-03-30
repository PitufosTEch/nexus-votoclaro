// Seed data: Legisladores chilenos (muestra representativa)
// Ejecutar con: npx ts-node scripts/seed-legisladores.ts

export const legisladoresSeed = [
  // Diputados
  { nombre: 'Karol', apellido_paterno: 'Cariola', apellido_materno: 'Oliva', tipo: 'diputado', partido: 'PC', region: 'Region Metropolitana', distrito_circunscripcion: 8 },
  { nombre: 'Gonzalo', apellido_paterno: 'Winter', apellido_materno: 'Etcheberry', tipo: 'diputado', partido: 'CS', region: 'Region Metropolitana', distrito_circunscripcion: 10 },
  { nombre: 'Vlado', apellido_paterno: 'Mirosevic', apellido_materno: 'Verdugo', tipo: 'diputado', partido: 'PL', region: 'Arica y Parinacota', distrito_circunscripcion: 1 },
  { nombre: 'Camila', apellido_paterno: 'Vallejo', apellido_materno: 'Dowling', tipo: 'diputado', partido: 'PC', region: 'Region Metropolitana', distrito_circunscripcion: 12 },
  { nombre: 'Diego', apellido_paterno: 'Schalper', apellido_materno: 'Sepulveda', tipo: 'diputado', partido: 'RN', region: "O'Higgins", distrito_circunscripcion: 15 },
  { nombre: 'Catalina', apellido_paterno: 'Perez', apellido_materno: 'Salinas', tipo: 'diputado', partido: 'RD', region: 'Region Metropolitana', distrito_circunscripcion: 9 },
  { nombre: 'Johannes', apellido_paterno: 'Kaiser', apellido_materno: 'Barents-von Hohenhagen', tipo: 'diputado', partido: 'Republicanos', region: 'Region Metropolitana', distrito_circunscripcion: 11 },
  { nombre: 'Pamela', apellido_paterno: 'Jiles', apellido_materno: 'Moreno', tipo: 'diputado', partido: 'PH', region: 'Region Metropolitana', distrito_circunscripcion: 12 },
  { nombre: 'Giorgio', apellido_paterno: 'Jackson', apellido_materno: 'Drago', tipo: 'diputado', partido: 'RD', region: 'Region Metropolitana', distrito_circunscripcion: 10 },
  { nombre: 'Ximena', apellido_paterno: 'Ossandon', apellido_materno: 'Irarrazabal', tipo: 'diputado', partido: 'RN', region: 'Region Metropolitana', distrito_circunscripcion: 8 },
  { nombre: 'Guillermo', apellido_paterno: 'Ramirez', apellido_materno: 'Diez', tipo: 'diputado', partido: 'UDI', region: 'Biobio', distrito_circunscripcion: 20 },
  { nombre: 'Maite', apellido_paterno: 'Orsini', apellido_materno: 'Pascal', tipo: 'diputado', partido: 'RD', region: 'Region Metropolitana', distrito_circunscripcion: 9 },
  { nombre: 'Jose Miguel', apellido_paterno: 'Castro', apellido_materno: 'Bascunan', tipo: 'diputado', partido: 'RN', region: 'Maule', distrito_circunscripcion: 17 },
  { nombre: 'Lorena', apellido_paterno: 'Fries', apellido_materno: 'Monleon', tipo: 'diputado', partido: 'FA', region: 'Region Metropolitana', distrito_circunscripcion: 10 },
  { nombre: 'Henry', apellido_paterno: 'Leal', apellido_materno: 'Bizama', tipo: 'diputado', partido: 'UDI', region: 'Biobio', distrito_circunscripcion: 21 },
  // Senadores
  { nombre: 'Isabel', apellido_paterno: 'Allende', apellido_materno: 'Bussi', tipo: 'senador', partido: 'PS', region: 'Valparaiso', distrito_circunscripcion: 5 },
  { nombre: 'Juan Antonio', apellido_paterno: 'Coloma', apellido_materno: 'Correa', tipo: 'senador', partido: 'UDI', region: 'Maule', distrito_circunscripcion: 9 },
  { nombre: 'Yasna', apellido_paterno: 'Provoste', apellido_materno: 'Campillay', tipo: 'senador', partido: 'DC', region: 'Atacama', distrito_circunscripcion: 3 },
  { nombre: 'Jose Garcia', apellido_paterno: 'Ruminot', apellido_materno: '', tipo: 'senador', partido: 'RN', region: 'Biobio', distrito_circunscripcion: 11 },
  { nombre: 'Fabiola', apellido_paterno: 'Campillai', apellido_materno: 'Rojas', tipo: 'senador', partido: 'IND', region: 'Region Metropolitana', distrito_circunscripcion: 7 },
  { nombre: 'Luz', apellido_paterno: 'Ebensperger', apellido_materno: 'Orrego', tipo: 'senador', partido: 'UDI', region: 'Tarapaca', distrito_circunscripcion: 2 },
  { nombre: 'Alejandro', apellido_paterno: 'Guillier', apellido_materno: 'Alvarez', tipo: 'senador', partido: 'IND', region: 'Antofagasta', distrito_circunscripcion: 2 },
  { nombre: 'Matias', apellido_paterno: 'Walker', apellido_materno: 'Prieto', tipo: 'senador', partido: 'DC', region: 'Coquimbo', distrito_circunscripcion: 4 },
  { nombre: 'Claudia', apellido_paterno: 'Pascual', apellido_materno: 'Grau', tipo: 'senador', partido: 'PC', region: 'Region Metropolitana', distrito_circunscripcion: 7 },
  { nombre: 'Javier', apellido_paterno: 'Macaya', apellido_materno: 'Danus', tipo: 'senador', partido: 'UDI', region: "O'Higgins", distrito_circunscripcion: 8 },
]

// Votaciones de ejemplo
export const votacionesSeed = [
  { boletin: '14614-07', camara: 'diputados', fecha: '2024-01-15', descripcion: 'Proyecto de ley que modifica la jornada laboral de 45 a 40 horas semanales', resultado: 'aprobado', votos_a_favor: 110, votos_en_contra: 30, abstenciones: 5 },
  { boletin: '15234-12', camara: 'senado', fecha: '2024-02-20', descripcion: 'Reforma al sistema de pensiones - Indicacion sustitutiva', resultado: 'aprobado', votos_a_favor: 28, votos_en_contra: 18, abstenciones: 3 },
  { boletin: '13191-04', camara: 'diputados', fecha: '2024-03-05', descripcion: 'Proyecto de ley sobre delitos informaticos y ciberseguridad', resultado: 'aprobado', votos_a_favor: 125, votos_en_contra: 12, abstenciones: 8 },
  { boletin: '14580-11', camara: 'senado', fecha: '2024-03-18', descripcion: 'Ley de presupuestos del sector publico para el ano 2024 - Partida Ministerio de Educacion', resultado: 'aprobado', votos_a_favor: 32, votos_en_contra: 14, abstenciones: 2 },
  { boletin: '15876-06', camara: 'diputados', fecha: '2024-04-10', descripcion: 'Proyecto que establece royalty a la gran mineria del cobre', resultado: 'rechazado', votos_a_favor: 65, votos_en_contra: 78, abstenciones: 2 },
  { boletin: '14432-25', camara: 'diputados', fecha: '2024-04-22', descripcion: 'Modifica el Codigo Penal para aumentar penas por robo con violencia e intimidacion', resultado: 'aprobado', votos_a_favor: 132, votos_en_contra: 8, abstenciones: 5 },
  { boletin: '16001-03', camara: 'senado', fecha: '2024-05-08', descripcion: 'Proyecto de ley sobre proteccion de datos personales', resultado: 'aprobado', votos_a_favor: 38, votos_en_contra: 5, abstenciones: 4 },
  { boletin: '14789-15', camara: 'diputados', fecha: '2024-05-20', descripcion: 'Regulacion del trabajo en plataformas digitales (Uber, Rappi, Cornershop)', resultado: 'aprobado', votos_a_favor: 98, votos_en_contra: 42, abstenciones: 5 },
  { boletin: '15500-08', camara: 'senado', fecha: '2024-06-12', descripcion: 'Proyecto de ley que crea el Servicio Nacional de Acceso a la Justicia', resultado: 'empate', votos_a_favor: 22, votos_en_contra: 22, abstenciones: 3 },
  { boletin: '16120-11', camara: 'diputados', fecha: '2024-06-28', descripcion: 'Reforma constitucional sobre el derecho a la vivienda digna', resultado: 'rechazado', votos_a_favor: 72, votos_en_contra: 73, abstenciones: 0 },
  { boletin: '15333-04', camara: 'diputados', fecha: '2024-07-15', descripcion: 'Ley de migracion y extranjeria - Indicaciones del Ejecutivo', resultado: 'aprobado', votos_a_favor: 89, votos_en_contra: 51, abstenciones: 5 },
  { boletin: '14998-22', camara: 'senado', fecha: '2024-08-05', descripcion: 'Proyecto que modifica la ley sobre bases generales del medio ambiente', resultado: 'aprobado', votos_a_favor: 30, votos_en_contra: 12, abstenciones: 5 },
]
