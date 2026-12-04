import { NextResponse } from 'next/server';
import { horariosOcupados } from '@/lib/almacen';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/** Horarios ya tomados. Solo las horas: ningún dato de quién las reservó. */
export async function GET() {
  try {
    return NextResponse.json({ ocupados: await horariosOcupados() });
  } catch (e) {
    console.error('No se pudo leer la disponibilidad', e instanceof Error ? e.message : e);
    return NextResponse.json({ ocupados: [] });
  }
}
