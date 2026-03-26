import { NextRequest, NextResponse } from 'next/server'
import { analizarConsulta } from '@/lib/claude'
import type { AnalisisRequest } from '@/lib/claude'

export async function POST(request: NextRequest) {
  try {
    const body: AnalisisRequest = await request.json()
    if (!body.consulta || body.consulta.trim().length === 0) {
      return NextResponse.json({ error: 'La consulta es requerida' }, { status: 400 })
    }
    if (body.consulta.length > 2000) {
      return NextResponse.json({ error: 'La consulta no puede exceder 2000 caracteres' }, { status: 400 })
    }
    const resultado = await analizarConsulta(body)
    return NextResponse.json(resultado)
  } catch (error) {
    console.error('Error en /api/analyze:', error)
    return NextResponse.json({ error: 'Error interno del servidor' }, { status: 500 })
  }
}
