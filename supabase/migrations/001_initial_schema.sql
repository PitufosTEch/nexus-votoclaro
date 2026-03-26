CREATE TABLE IF NOT EXISTS legisladores (
  id SERIAL PRIMARY KEY, nombre VARCHAR(100) NOT NULL, apellido_paterno VARCHAR(100) NOT NULL,
  apellido_materno VARCHAR(100) NOT NULL, tipo VARCHAR(20) NOT NULL CHECK (tipo IN ('diputado', 'senador')),
  partido VARCHAR(100) NOT NULL, region VARCHAR(100) NOT NULL, distrito_circunscripcion INTEGER NOT NULL,
  foto_url TEXT, activo BOOLEAN DEFAULT true, created_at TIMESTAMPTZ DEFAULT NOW(), updated_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS votaciones (
  id SERIAL PRIMARY KEY, boletin VARCHAR(50) NOT NULL, camara VARCHAR(20) NOT NULL CHECK (camara IN ('diputados', 'senado')),
  fecha DATE NOT NULL, descripcion TEXT NOT NULL, resultado VARCHAR(20) NOT NULL CHECK (resultado IN ('aprobado', 'rechazado', 'empate')),
  votos_a_favor INTEGER DEFAULT 0, votos_en_contra INTEGER DEFAULT 0, abstenciones INTEGER DEFAULT 0, created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS votos (
  id SERIAL PRIMARY KEY, votacion_id INTEGER NOT NULL REFERENCES votaciones(id) ON DELETE CASCADE,
  legislador_id INTEGER NOT NULL REFERENCES legisladores(id) ON DELETE CASCADE,
  voto VARCHAR(20) NOT NULL CHECK (voto IN ('a_favor', 'en_contra', 'abstencion', 'pareo', 'ausente')),
  created_at TIMESTAMPTZ DEFAULT NOW(), UNIQUE(votacion_id, legislador_id)
);
CREATE TABLE IF NOT EXISTS proyectos_ley (
  id SERIAL PRIMARY KEY, boletin VARCHAR(50) NOT NULL UNIQUE, titulo TEXT NOT NULL, descripcion TEXT,
  estado VARCHAR(100) NOT NULL, fecha_ingreso DATE NOT NULL, camara_origen VARCHAR(20) NOT NULL CHECK (camara_origen IN ('diputados', 'senado')),
  url_fuente TEXT, created_at TIMESTAMPTZ DEFAULT NOW(), updated_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_legisladores_tipo ON legisladores(tipo);
CREATE INDEX IF NOT EXISTS idx_legisladores_partido ON legisladores(partido);
CREATE INDEX IF NOT EXISTS idx_votaciones_camara ON votaciones(camara);
CREATE INDEX IF NOT EXISTS idx_votaciones_fecha ON votaciones(fecha DESC);
CREATE INDEX IF NOT EXISTS idx_votos_votacion ON votos(votacion_id);
CREATE INDEX IF NOT EXISTS idx_votos_legislador ON votos(legislador_id);
