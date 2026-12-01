import { NextResponse } from 'next/server';
import { borrar, guardar, idValido, leer } from '@/lib/almacen';
import { haySesion, mismoOrigen } from '@/lib/sesion';
import { ESTADOS, type Estado } from '@/lib/tipos';

export const runtime = 'nodejs';

type Ctx = { params: Promise<{ id: string }> };

async function permitido(): Promise<NextResponse | null> {
  if (!(await haySesion())) {
    return NextResponse.json({ ok: false, mensaje: 'Tu sesión terminó. Vuelve a entrar.' }, { status: 401 });
  }
  if (!(await mismoOrigen())) {
    return NextResponse.json({ ok: false, mensaje: 'Petición no permitida.' }, { status: 403 });
  }
  return null;
}

export async function PATCH(req: Request, { params }: Ctx) {
  const bloqueo = await permitido();
  if (bloqueo) return bloqueo;

  const { id } = await params;
  if (!idValido(id)) return NextResponse.json({ ok: false, mensaje: 'Solicitud no encontrada.' }, { status: 404 });

  const actual = await leer(id);
  if (!actual) return NextResponse.json({ ok: false, mensaje: 'Solicitud no encontrada.' }, { status: 404 });

  const body = (await req.json().catch(() => ({}))) as { estado?: unknown; notas?: unknown };
  if (typeof body.estado === 'string' && ESTADOS.includes(body.estado as Estado)) {
    actual.estado = body.estado as Estado;
  }
  if (typeof body.notas === 'string') {
    actual.notas = body.notas.slice(0, 4000);
  }
  actual.actualizada = new Date().toISOString();
  await guardar(actual);
  return NextResponse.json({ ok: true, inscripcion: actual });
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const bloqueo = await permitido();
  if (bloqueo) return bloqueo;

  const { id } = await params;
  if (!idValido(id)) return NextResponse.json({ ok: false, mensaje: 'Solicitud no encontrada.' }, { status: 404 });
  await borrar(id);
  return NextResponse.json({ ok: true });
}
