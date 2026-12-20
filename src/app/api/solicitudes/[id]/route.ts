import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { CORS_HEADERS, esAdminValido, logActividad } from '@/lib/central'

export const dynamic = 'force-dynamic'

const ESTADOS = ['recibida', 'en_proceso', 'lista', 'publicada']

/** Línea base de progreso por estado (si no se envía un progreso explícito). */
const BASE_PROGRESO: Record<string, number> = {
  recibida: 10,
  en_proceso: 50,
  lista: 85,
  publicada: 100,
}

/** PATCH — el desarrollador actualiza estado, respuesta y progreso de una solicitud */
export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!esAdminValido(req)) {
    return NextResponse.json({ error: 'no_autorizado' }, { status: 401, headers: CORS_HEADERS })
  }

  const { id } = await params
  const solicitudId = parseInt(id, 10)
  if (Number.isNaN(solicitudId)) {
    return NextResponse.json({ error: 'id_invalido' }, { status: 400, headers: CORS_HEADERS })
  }

  const body = await req.json().catch(() => null)
  const data: {
    estado?: string
    respuesta?: string
    progreso?: number
    fase?: string | null
    tiempoEstimado?: string | null
  } = {}
  if (body?.estado && ESTADOS.includes(body.estado)) data.estado = body.estado
  if (typeof body?.respuesta === 'string') data.respuesta = body.respuesta.slice(0, 1000)
  if (typeof body?.progreso === 'number' && Number.isFinite(body.progreso)) {
    data.progreso = Math.max(0, Math.min(100, Math.round(body.progreso)))
  }
  if (body?.fase === null || typeof body?.fase === 'string') {
    data.fase =
      typeof body.fase === 'string' && body.fase.trim() ? body.fase.trim().slice(0, 120) : null
  }
  if (body?.tiempoEstimado === null || typeof body?.tiempoEstimado === 'string') {
    data.tiempoEstimado =
      typeof body.tiempoEstimado === 'string' && body.tiempoEstimado.trim()
        ? body.tiempoEstimado.trim().slice(0, 120)
        : null
  }
  // Si cambia el estado sin progreso explícito, aplicar la línea base del estado
  if (data.estado && data.progreso === undefined) {
    const base = BASE_PROGRESO[data.estado]
    if (base !== undefined) data.progreso = base
  }

  if (Object.keys(data).length === 0) {
    return NextResponse.json({ error: 'sin_cambios' }, { status: 400, headers: CORS_HEADERS })
  }

  // Candado optimista (aditivo — riesgo L4 de la era 8.5): si el cliente envía
  // candadoISO (el actualizadoEn que VIO en su última lectura), se verifica que
  // la fila siga igual: si otro turno la movió desde entonces, se rechaza con
  // 409 junto a la fila actual, para que nadie pise el trabajo de nadie.
  // Sin candadoISO, el PATCH se comporta exactamente como siempre.
  const candadoISO = typeof body?.candadoISO === 'string' ? body.candadoISO.trim() : null
  if (candadoISO) {
    const actual = await db.solicitud.findUnique({ where: { id: solicitudId } })
    if (!actual) {
      return NextResponse.json(
        { error: 'no_encontrada', mensaje: 'Esa solicitud ya no existe.' },
        { status: 404, headers: CORS_HEADERS }
      )
    }
    const marca = new Date(candadoISO).getTime()
    const fila = new Date(actual.actualizadoEn as unknown as string | number | Date).getTime()
    if (Number.isNaN(marca)) {
      return NextResponse.json(
        { error: 'candado_invalido', mensaje: 'candadoISO no es una fecha ISO válida.' },
        { status: 400, headers: CORS_HEADERS }
      )
    }
    if (!Number.isNaN(fila) && fila > marca + 2000) {
      return NextResponse.json(
        {
          error: 'otro_turno_la_trabaja',
          mensaje:
            'La solicitud cambió desde tu última lectura: otro turno ya la está trabajando. Vuelve a leerla y decide.',
          solicitud: actual,
        },
        { status: 409, headers: CORS_HEADERS }
      )
    }
  }

  const solicitud = await db.solicitud.update({ where: { id: solicitudId }, data })
  return NextResponse.json({ ok: true, solicitud }, { headers: CORS_HEADERS })
}

/**
 * POST — acciones sobre la solicitud.
 * { accion: 'reenviar' } vuelve la solicitud a la fila de trabajo:
 * útil cuando una tarea quedó congelada y el dueño quiere reactivarla
 * con un toque desde el panel (como presionar el botón de marcha).
 */
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!esAdminValido(req)) {
    return NextResponse.json({ error: 'no_autorizado' }, { status: 401, headers: CORS_HEADERS })
  }

  const { id } = await params
  const solicitudId = parseInt(id, 10)
  if (Number.isNaN(solicitudId)) {
    return NextResponse.json({ error: 'id_invalido' }, { status: 400, headers: CORS_HEADERS })
  }

  const body = await req.json().catch(() => null)
  if (body?.accion !== 'reenviar') {
    return NextResponse.json(
      { error: 'accion_invalida', mensaje: 'Acción no reconocida. Usa { accion: "reenviar" }.' },
      { status: 400, headers: CORS_HEADERS }
    )
  }

  const actual = await db.solicitud.findUnique({ where: { id: solicitudId } })
  if (!actual) {
    return NextResponse.json(
      { error: 'no_encontrada', mensaje: 'Esa solicitud ya no existe.' },
      { status: 404, headers: CORS_HEADERS }
    )
  }
  if (actual.estado === 'publicada') {
    return NextResponse.json(
      {
        error: 'ya_publicada',
        mensaje: 'Esta solicitud ya está publicada. Si quieres otro cambio, crea una solicitud nueva.',
      },
      { status: 409, headers: CORS_HEADERS }
    )
  }

  const cuando = new Date().toLocaleString('es-MX', { dateStyle: 'medium', timeStyle: 'short' })
  const solicitud = await db.solicitud.update({
    where: { id: solicitudId },
    data: {
      estado: 'recibida',
      progreso: 5,
      fase: 'Reenviada desde el panel — en espera de arranque',
      tiempoEstimado: null,
      respuesta: `🔁 Reenviada desde el panel (${cuando}) — volvió a la fila de trabajo; el ciclo automático la pondrá en marcha en cuanto la detecte.`,
    },
  })

  await logActividad(
    'solicitud',
    `Solicitud #${solicitudId} reenviada desde el panel (estaba: ${actual.estado}) — vuelve a la fila`
  )

  return NextResponse.json({ ok: true, solicitud }, { headers: CORS_HEADERS })
}
