import { NextResponse } from 'next/server';
import { AlmacenNoConfigurado, guardar, nuevoId } from '@/lib/almacen';
import { avisarNuevaSolicitud } from '@/lib/aviso';
import { dentroDelLimite, ipCliente } from '@/lib/sesion';
import type { Inscripcion } from '@/lib/tipos';
import { validar } from '@/lib/validar';

export const runtime = 'nodejs';

export async function POST(req: Request) {
  const ip = await ipCliente();
  if (!dentroDelLimite(`form:${ip}`, 5, 10 * 60 * 1000)) {
    return NextResponse.json(
      { ok: false, mensaje: 'Recibí varias solicitudes seguidas desde tu conexión. Espera unos minutos y vuelve a intentarlo.' },
      { status: 429 },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, mensaje: 'No se pudo leer la solicitud.' }, { status: 400 });
  }

  // Trampas para robots: un campo que las personas no ven y un tiempo mínimo de llenado.
  const relleno = typeof body.sitio_web === 'string' && body.sitio_web.length > 0;
  const demasiadoRapido = typeof body.ms === 'number' && body.ms < 2500;
  if (relleno || demasiadoRapido) {
    return NextResponse.json({ ok: true });
  }

  const { datos, errores } = validar(body);
  if (!datos) {
    return NextResponse.json(
      { ok: false, mensaje: 'Revisa los campos marcados.', errores },
      { status: 422 },
    );
  }

  const ahora = new Date().toISOString();
  const inscripcion: Inscripcion = {
    id: nuevoId(),
    creada: ahora,
    ...datos,
    consentimiento: ahora,
    estado: 'nueva',
    notas: '',
    actualizada: ahora,
  };

  try {
    await guardar(inscripcion);
  } catch (e) {
    console.error('No se pudo guardar la solicitud', e instanceof Error ? e.message : e);
    const noConfigurado = e instanceof AlmacenNoConfigurado;
    return NextResponse.json(
      {
        ok: false,
        mensaje: noConfigurado
          ? 'El formulario todavía no está activo. Escríbeme directamente por correo.'
          : 'No se pudo guardar tu solicitud. Inténtalo de nuevo o escríbeme por correo.',
      },
      { status: noConfigurado ? 503 : 500 },
    );
  }

  await avisarNuevaSolicitud();
  return NextResponse.json({ ok: true });
}
