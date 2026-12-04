import { NextResponse } from 'next/server';
import { anotarVisita } from '@/lib/almacen';
import { dentroDelLimite, ipCliente } from '@/lib/sesion';
import { ORIGENES, type Origen } from '@/lib/tipos';

export const runtime = 'nodejs';

/**
 * Cuenta una visita por su origen (Instagram, directo u otro sitio).
 * No guarda nada de la persona: ni dirección IP, ni navegador, ni identificador.
 * La IP se usa un instante, en memoria, solo para no contar la misma visita muchas veces.
 */
export async function POST(req: Request) {
  const ip = await ipCliente();
  if (!dentroDelLimite(`visita:${ip}`, 6, 60 * 60 * 1000)) return NextResponse.json({ ok: true });

  let origen: Origen = 'directo';
  try {
    const body = (await req.json()) as { origen?: unknown };
    if (ORIGENES.includes(body.origen as Origen)) origen = body.origen as Origen;
  } catch {
    /* sin cuerpo: cuenta como visita directa */
  }

  try {
    await anotarVisita(origen);
  } catch (e) {
    console.error('No se pudo anotar la visita', e instanceof Error ? e.message : e);
  }
  return NextResponse.json({ ok: true });
}
