# Nexus VotoClaro

Plataforma de transparencia legislativa para Chile. Consulta, analiza y compara votaciones de diputados y senadores usando inteligencia artificial.

## Stack

- **Frontend**: Next.js 14 (App Router) + TypeScript + Tailwind CSS
- **Backend**: Next.js API Routes
- **Base de datos**: Supabase (PostgreSQL)
- **IA**: Claude API (Anthropic)
- **Deploy**: Vercel

## Inicio rapido

```bash
# Instalar dependencias
npm install

# Copiar variables de entorno
cp .env.example .env

# Configurar .env con tus credenciales de Supabase y Anthropic

# Servidor de desarrollo
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000)

## Estructura

```
src/
  app/                    # Pages y API routes (App Router)
    api/analyze/          # Endpoint IA (Claude)
    api/legisladores/     # CRUD legisladores
    api/votaciones/       # CRUD votaciones
    legisladores/         # Directorio + detalle
    votaciones/           # Historial
    analisis/             # Consulta IA + comparador
  components/
    layout/               # Header, Footer
    ui/                   # Badge, Card, Pagination, Search, Loading
    charts/               # VoteBar, StatsGrid, PartidoDistribution, Timeline
  lib/                    # Supabase client, Claude client, API clients
  types/                  # TypeScript types + Supabase Database type
supabase/migrations/      # Schema SQL
docs/                     # Arquitectura, endpoints, sprints
```

## Funcionalidades

- Directorio de legisladores con busqueda y filtros
- Historial de votaciones con barras de resultado
- Detalle de legislador con historial de votos
- Analisis con IA: consulta libre, comparacion de legisladores, tendencias
- SEO optimizado, responsive, error handling

## Licencia

MIT
