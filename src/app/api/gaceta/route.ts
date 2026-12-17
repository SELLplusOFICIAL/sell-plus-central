import { NextRequest } from 'next/server'
import { corsJson, corsOptions } from '@/lib/central'
import { db } from '@/lib/db'
import { resumenDe } from '@/lib/resumenes'
import { CANASTA_SNAPSHOT } from '@/lib/canasta-snapshot'

export const dynamic = 'force-dynamic'

/**
 * GACETA SELL-PLUS — 8.3.11 «Cifra Granate»
 * ========================================
 * Información INFORMATIVA del día, tomada SOLO de fuentes confiables y
 * oficiales (regla del dueño). La Gaceta no opina, no predice y no
 * inventa: cada renglón trae su dato, su fuente y su fecha.
 *
 *   · CANASTA BÁSICA (24 alimentos): precios oficiales observados por
 *     PROFECO en el programa Quién es Quién en los Precios (QQP) — el
 *     snapshot vive en src/lib/canasta-snapshot.ts y se refresca con el
 *     script de la casa (cada alimento trae su fecha de observación).
 *   · CANASTA PACIC: costo más bajo y más alto por canasta completa,
 *     tal cual los publica PROFECO en su monitoreo semanal oficial.
 *   · Tipo de cambio USD→MXN y EUR→MXN: Banco Central Europeo (BCE),
 *     tasas de referencia oficiales vía frankfurter.app (sin token).
 *   · Próximo día de descanso obligatorio en México: Ley Federal del
 *     Trabajo, Art. 74 (fechas oficiales, calculadas — nada inventado).
 *   · Avisos de la casa: última versión oficial publicada de Sell-Plus
 *     (este mismo registro de versiones es la fuente).
 *
 * El POS consulta este endpoint al abrir la Gaceta. Si el POS NO tiene
 * Internet, la Gaceta NO se emite hasta reconectar (regla del dueño):
 * ese comportamiento vive en el POS — aquí solo servimos datos frescos
 * y etiquetados con su fuente. El programa dibuja los renglones de
 * `items` tal cual (banda y Mensajes del dueño); `canasta` lleva el
 * detalle completo para la página /gaceta de la Central.
 */

type ItemGaceta = {
  tipo: string
  titulo: string
  dato: string | null
  fuente: string
  url?: string
  fechaDato?: string | null
}

/** fetch con tope de tiempo para no colgar la emisión si la fuente tarda. */
async function fetchConTope(url: string, ms: number, revalidate: number): Promise<Response | null> {
  try {
    const ctl = new AbortController()
    const t = setTimeout(() => ctl.abort(), ms)
    const r = await fetch(url, { signal: ctl.signal, next: { revalidate } })
    clearTimeout(t)
    if (!r.ok) return null
    return r
  } catch {
    return null
  }
}

/** Primer lunes n de un mes (1 = primer lunes, 3 = tercer lunes). */
function lunesN(month0: number, n: number, year: number): Date {
  const d = new Date(Date.UTC(year, month0, 1))
  const offset = (8 - d.getUTCDay()) % 7 // lunes = 1
  d.setUTCDate(1 + offset + (n - 1) * 7)
  return d
}

const MESES = [
  'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
  'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
]

function fmtDia(d: Date): string {
  return `${d.getUTCDate()} de ${MESES[d.getUTCMonth()]} de ${d.getUTCFullYear()}`
}

/** Festivos oficiales de descanso (LFT Art. 74) — próximos desde hoy. */
function festivosMX(hoy: Date): Array<{ dia: Date; nombre: string }> {
  const year = hoy.getUTCFullYear()
  const lista: Array<{ dia: Date; nombre: string }> = [
    { dia: new Date(Date.UTC(year, 0, 1)), nombre: 'Año Nuevo' },
    { dia: lunesN(1, 1, year), nombre: 'Día de la Constitución' },
    { dia: lunesN(2, 3, year), nombre: 'Natalicio de Benito Juárez' },
    { dia: new Date(Date.UTC(year, 4, 1)), nombre: 'Día del Trabajo' },
    { dia: new Date(Date.UTC(year, 8, 16)), nombre: 'Independencia de México' },
    { dia: lunesN(10, 3, year), nombre: 'Día de la Revolución' },
    { dia: new Date(Date.UTC(year, 11, 25)), nombre: 'Navidad' },
  ]
  // 1 de diciembre de transmisión del Poder Ejecutivo cada 6 años (2024, 2030…).
  if ((year - 2024) % 6 === 0) lista.push({ dia: new Date(Date.UTC(year, 11, 1)), nombre: 'Transmisión del Poder Ejecutivo' })
  const base = new Date(Date.UTC(hoy.getUTCFullYear(), hoy.getUTCMonth(), hoy.getUTCDate()))
  const proximos = lista
    .filter((f) => f.dia.getTime() >= base.getTime())
    .sort((a, b) => a.dia.getTime() - b.dia.getTime())
    .slice(0, 2)
  if (proximos.length === 0) {
    // ya pasaron los de este año: el próximo es el 1 de enero del año siguiente
    proximos.push({ dia: new Date(Date.UTC(year + 1, 0, 1)), nombre: 'Año Nuevo' })
  }
  return proximos
}

const SRC_BCE = 'Banco Central Europeo — tipo de cambio de referencia'
const SRC_PROFECO = 'PROFECO — Quién es Quién en los Precios (precios observados)'

export async function GET(req: NextRequest) {
  const emitidoEn = new Date().toISOString()
  const hoy = new Date()
  const items: ItemGaceta[] = []

  // — CANASTA BÁSICA: precios oficiales PROFECO (snapshot de la casa) —
  try {
    const conPrecio = (CANASTA_SNAPSHOT.productos as ReadonlyArray<{
      clave: string; nombre: string; presentacion: string;
      promedio: number | null; min: number | null; max: number | null; tiendas: number; fecha: string | null;
    }>).filter((p) => p.promedio !== null)

    if (conPrecio.length > 0) {
      const fmt = (n: number) => `$${n.toFixed(2)}`
      const resumenBanda = conPrecio
        .map((p) => `${p.nombre} ${fmt(p.promedio as number)}`)
        .join(' · ')
      items.push({
        tipo: 'canasta',
        titulo: 'Canasta básica — precios de referencia (PROFECO)',
        dato: resumenBanda,
        fuente: `${SRC_PROFECO} · ${CANASTA_SNAPSHOT.ciudad}`,
        url: CANASTA_SNAPSHOT.urlFuente,
        fechaDato: conPrecio.map((p) => p.fecha).sort().at(-1) ?? null,
      })
    }
  } catch { /* el snapshot siempre viaja con el código; nunca debe fallar */ }

  // — Canasta PACIC: costo mínimo y máximo por canasta completa (boletín oficial semanal) —
  try {
    const pacic = CANASTA_SNAPSHOT.pacic
    items.push({
      tipo: 'canasta_pacic',
      titulo: `Canasta de 24 productos — costo por canasta (${pacic.vigencia.toLowerCase()})`,
      dato: `desde ${fmtPacic(pacic.min.precio)} (${pacic.min.establecimiento}, ${pacic.min.ciudad}) hasta ${fmtPacic(pacic.max.precio)} (${pacic.max.establecimiento}, ${pacic.max.ciudad})`,
      fuente: pacic.fuente,
      url: pacic.urlFuente,
      fechaDato: pacic.edicion,
    })
  } catch { /* idem */ }

  // — Tipo de cambio (BCE, referencia oficial) —
  try {
    const r = await fetchConTope('https://api.frankfurter.app/latest?from=USD&to=MXN', 8000, 1800)
    if (r) {
      const j = (await r.json()) as { rates?: Record<string, number>; date?: string }
      const mxn = j.rates && j.rates.MXN
      items.push({
        tipo: 'tipo_cambio',
        titulo: 'Dólar estadounidense (USD → MXN)',
        dato: mxn ? Number(mxn).toFixed(2) : null,
        fuente: SRC_BCE,
        url: 'https://www.banxico.org.mx',
        fechaDato: j.date || null,
      })
    }
  } catch { /* fuente no disponible: el renglón se marca abajo */ }

  try {
    const r = await fetchConTope('https://api.frankfurter.app/latest?from=EUR&to=MXN', 8000, 1800)
    if (r) {
      const j = (await r.json()) as { rates?: Record<string, number>; date?: string }
      const mxn = j.rates && j.rates.MXN
      items.push({
        tipo: 'tipo_cambio',
        titulo: 'Euro (EUR → MXN)',
        dato: mxn ? Number(mxn).toFixed(2) : null,
        fuente: SRC_BCE,
        fechaDato: j.date || null,
      })
    }
  } catch { /* idem */ }

  // — Festivos oficiales (LFT Art. 74) —
  try {
    const fx = festivosMX(hoy)
    for (const f of fx) {
      items.push({
        tipo: 'festivo',
        titulo: `Próximo día de descanso obligatorio: ${fmtDia(f.dia)}`,
        dato: f.nombre,
        fuente: 'Ley Federal del Trabajo de México, Art. 74',
      })
    }
  } catch { /* nunca debe pasar, pero se conserva el patrón */ }

  // — Avisos de la casa: última versión oficial publicada —
  try {
    const ult = await db.version.findMany({
      where: { activo: true },
      orderBy: { fecha: 'desc' },
      take: 1,
    })
    const v = ult[0]
    if (v) {
      items.push({
        tipo: 'casa',
        titulo: `Sell-Plus ${v.version} — última versión oficial publicada`,
        dato: resumenDe(v.version, v.notas),
        fuente: 'Central Sell-Plus (oficial de la casa)',
        fechaDato: v.fecha.toISOString(),
      })
    }
  } catch { /* la Central responde el resto aunque la BD tarde */ }

  return corsJson({
    ok: true,
    emisora: 'Gaceta Sell-Plus',
    emitidoEn,
    nota: 'Informativa: solo datos de fuentes confiables y oficiales. Sin Internet, el POS no la emite hasta reconectar.',
    // Detalle completo de la canasta básica (página /gaceta de la Central):
    canasta: {
      actualizadoEn: CANASTA_SNAPSHOT.generadoEn,
      ciudad: CANASTA_SNAPSHOT.ciudad,
      fuente: CANASTA_SNAPSHOT.fuente,
      urlFuente: CANASTA_SNAPSHOT.urlFuente,
      metodo: CANASTA_SNAPSHOT.metodo,
      productos: CANASTA_SNAPSHOT.productos,
    },
    items,
  })
}

function fmtPacic(n: number): string {
  return `$${Number(n).toFixed(2)}`
}

export async function OPTIONS() {
  return corsOptions()
}
