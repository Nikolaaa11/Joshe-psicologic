import { NextResponse } from 'next/server';
import { AlmacenNoConfigurado, guardar, horariosOcupados, nuevoId } from '@/lib/almacen';
import { avisarAlEquipo, confirmarALaPersona } from '@/lib/correo';
import { dentroDelLimite, ipCliente } from '@/lib/sesion';
import type { Reserva } from '@/lib/tipos';
import { validar } from '@/lib/validar';

export const runtime = 'nodejs';

export async function POST(req: Request) {
  const ip = await ipCliente();
  if (!dentroDelLimite(`reserva:${ip}`, 5, 10 * 60 * 1000)) {
    return NextResponse.json(
      { ok: false, mensaje: 'Hemos recibido varias solicitudes seguidas desde tu conexión. Espera unos minutos e inténtalo de nuevo.' },
      { status: 429 },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, mensaje: 'No se ha podido leer la solicitud.' }, { status: 400 });
  }

  // Trampas para robots: un campo que las personas no ven y un tiempo mínimo de llenado.
  const relleno = typeof body.sitio_web === 'string' && body.sitio_web.length > 0;
  const demasiadoRapido = typeof body.ms === 'number' && body.ms < 2500;
  if (relleno || demasiadoRapido) return NextResponse.json({ ok: true });

  const { datos, errores } = validar(body);
  if (!datos) {
    return NextResponse.json({ ok: false, mensaje: 'Revisa los campos marcados.', errores }, { status: 422 });
  }

  try {
    if (datos.horario && (await horariosOcupados()).includes(datos.horario)) {
      return NextResponse.json(
        {
          ok: false,
          mensaje: 'Ese horario se acaba de ocupar. Elige otro.',
          errores: { horario: 'Ese horario se acaba de ocupar. Elige otro.' },
        },
        { status: 409 },
      );
    }

    const ahora = new Date().toISOString();
    const reserva: Reserva = {
      id: nuevoId(),
      creada: ahora,
      ...datos,
      consentimiento: ahora,
      estado: 'nueva',
      notas: '',
      actualizada: ahora,
      via: 'formulario',
    };
    await guardar(reserva);
    await Promise.all([confirmarALaPersona(reserva), avisarAlEquipo()]);
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error('No se pudo guardar la reserva', e instanceof Error ? e.message : e);
    const noConfigurado = e instanceof AlmacenNoConfigurado;
    return NextResponse.json(
      {
        ok: false,
        mensaje: noConfigurado
          ? 'La agenda todavía no está activa. Escríbenos por Instagram.'
          : 'No se ha podido guardar tu reserva. Inténtalo de nuevo o escríbenos por Instagram.',
      },
      { status: noConfigurado ? 503 : 500 },
    );
  }
}
