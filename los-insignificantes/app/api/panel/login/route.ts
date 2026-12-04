import { NextResponse } from 'next/server';
import { abrirSesion, claveCorrecta, dentroDelLimite, ipCliente, mismoOrigen, panelConfigurado } from '@/lib/sesion';

export const runtime = 'nodejs';

export async function POST(req: Request) {
  if (!panelConfigurado()) {
    return NextResponse.json(
      { ok: false, mensaje: 'El panel no está configurado: faltan ADMIN_PASSWORD y SESSION_SECRET.' },
      { status: 503 },
    );
  }
  if (!(await mismoOrigen())) {
    return NextResponse.json({ ok: false, mensaje: 'Petición no permitida.' }, { status: 403 });
  }
  const ip = await ipCliente();
  if (!dentroDelLimite(`login:${ip}`, 8, 15 * 60 * 1000)) {
    return NextResponse.json(
      { ok: false, mensaje: 'Demasiados intentos. Espera 15 minutos antes de volver a probar.' },
      { status: 429 },
    );
  }

  let clave = '';
  try {
    const body = (await req.json()) as { clave?: unknown };
    if (typeof body.clave === 'string') clave = body.clave;
  } catch {
    /* cuerpo vacío o inválido: se trata como clave incorrecta */
  }

  await new Promise((r) => setTimeout(r, 400));
  if (!claveCorrecta(clave)) {
    return NextResponse.json({ ok: false, mensaje: 'La contraseña no coincide.' }, { status: 401 });
  }
  await abrirSesion();
  return NextResponse.json({ ok: true });
}
