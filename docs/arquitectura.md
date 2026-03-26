# Arquitectura — Nexus VotoClaro

## Flujo de Datos
1. **Sincronizacion**: Scripts obtienen datos de las APIs legislativas y los guardan en Supabase.
2. **Consulta**: El frontend hace requests a las API Routes de Next.js.
3. **API Routes**: Consultan Supabase y devuelven datos formateados.
4. **Analisis IA**: El endpoint /api/analyze envia contexto a Claude API y devuelve el analisis.
