# Plan de Sprints

## Sprint 1 — Fundacion [COMPLETO]
- Setup proyecto Next.js 14 + TypeScript + Tailwind
- Estructura de carpetas, API routes, types, migrations
- Paginas placeholder, layout, header/footer
- Integracion base con Supabase y Claude API

## Sprint 2 — Datos + Visualizacion [COMPLETO]
- Componentes UI: SearchInput, Badge, Pagination, Loading/Empty states
- Cards: LegisladorCard, VotacionCard
- Graficos: VoteBar, StatsGrid
- Seed data con 20 legisladores y 12 votaciones reales
- Paginas funcionales con filtros, busqueda y paginacion
- Detalle legislador con historial de votos
- Home page con datos dinamicos

## Sprint 3 — IA + Analisis Avanzado [COMPLETO]
- Claude client mejorado con contexto de datos reales
- 3 modos de analisis: consulta libre, comparar legisladores, tendencias
- Pagina analisis rediseñada con tabs, ejemplos, selector de legisladores
- Pagina dedicada de comparacion de legisladores
- Graficos: PartidoDistribution, VotacionTimeline
- API analyze con soporte para multiples tipos de analisis
- Indicador de confianza y fuentes en resultados

## Sprint 4 — UX + Deploy Produccion [COMPLETO]
- SEO: metadata por seccion, OpenGraph, Twitter Cards, sitemap, robots.txt
- Header sticky con backdrop blur, navegacion activa, logo con icono
- Footer rediseñado con 3 columnas
- CSS: componentes utilitarios (btn-primary, card, input-field), animaciones
- Error handling: 404, error boundary, loading state global
- Vercel config con region Sudamerica (gru1)
- Security headers en API routes
- Next.js image optimization para fotos externas
- Layouts con metadata por seccion
- README del proyecto
