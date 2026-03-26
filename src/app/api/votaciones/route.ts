import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const camara = searchParams.get('camara')
    const resultado = searchParams.get('resultado')
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '20')
    const offset = (page - 1) * limit

    let query = supabase.from('votaciones').select('*', { count: 'exact' }).range(offset, offset + limit - 1).order('fecha', { ascending: false })
    if (camara) query = query.eq('camara', camara)
    if (resultado) query = query.eq('resultado', resultado)

    const { data, count, error } = await query
    if (error) {
      console.error('Error fetching votaciones:', error)
      return NextResponse.json({ error: 'Error al obtener votaciones' }, { status: 500 })
    }
    return NextResponse.json({ data, pagination: { page, limit, total: count || 0, totalPages: Math.ceil((count || 0) / limit) } })
  } catch (error) {
    console.error('Error en /api/votaciones:', error)
    return NextResponse.json({ error: 'Error interno del servidor' }, { status: 500 })
  }
}
