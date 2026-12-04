import { NextResponse } from 'next/server';
import { cerrarSesion, mismoOrigen } from '@/lib/sesion';

export const runtime = 'nodejs';

export async function POST() {
  if (!(await mismoOrigen())) {
    return NextResponse.json({ ok: false }, { status: 403 });
  }
  await cerrarSesion();
  return NextResponse.json({ ok: true });
}
