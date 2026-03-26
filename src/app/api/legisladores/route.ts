import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const tipo = searchParams.get('tipo')
    const partido = searchParams.get('partido')
    const region = searchParams.get('region')
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '20')
    const offset = (page - 1) * limit

    let query = supabase.from('legisladores').select('*', { count: 'exact' }).eq('activo', true).range(offset, offset + limit - 1).order('apellido_paterno')
    if (tipo) query = query.eq('tipo', tipo)
    if (partido) query = query.eq('partido', partido)
    if (region) query = query.eq('region', region)

    const { data, count, error } = await query
    if (error) {
      console.error('Error fetching legisladores:', error)
      return NextResponse.json({ error: 'Error al obtener legisladores' }, { status: 500 })
    }
    return NextResponse.json({ data, pagination: { page, limit, total: count || 0, totalPages: Math.ceil((count || 0) / limit) } })
  } catch (error) {
    console.error('Error en /api/legisladores:', error)
    return NextResponse.json({ error: 'Error interno del servidor' }, { status: 500 })
  }
}
