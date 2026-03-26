# API Endpoints — Nexus VotoClaro

## GET /api/legisladores
Filtros: tipo, partido, region, page, limit

## GET /api/votaciones
Filtros: camara, resultado, page, limit

## POST /api/analyze
Body: { consulta, contexto?, legisladorId?, votacionId? }
