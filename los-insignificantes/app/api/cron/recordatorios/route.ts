import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { guardar, listar } from '@/lib/almacen';
import { correoConfigurado, recordarALaPersona } from '@/lib/correo';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/** Vercel llama una vez por día. Entran las entrevistas de hoy y de mañana. */
const VENTANA_MS = 36 * 60 * 60 * 1000;

function autorizado(req: Request): boolean {
  const secreto = process.env.CRON_SECRET;
  if (!secreto) return false;
  const dado = Buffer.from(req.headers.get('authorization') ?? '');
  const esperado = Buffer.from(`Bearer ${secreto}`);
  return dado.length === esperado.length && crypto.timingSafeEqual(dado, esperado);
}

/**
 * Recordatorio por correo de la agenda propia.
 * Solo para entrevistas ya confirmadas (estado "agendada"): una reserva que todavía
 * no hablaron con la persona no se recuerda. Las de Cal.com las recuerda Cal.com.
 */
export async function GET(req: Request) {
  if (!autorizado(req)) return NextResponse.json({ ok: false }, { status: 401 });
  if (!correoConfigurado()) return NextResponse.json({ ok: true, enviados: 0, motivo: 'correo sin configurar' });

  const ahora = Date.now();
  let enviados = 0;
  let fallidos = 0;
  try {
    for (const r of await listar()) {
      if (r.via !== 'formulario' || r.estado !== 'agendada' || !r.horario || r.recordada) continue;
      const falta = new Date(r.horario).getTime() - ahora;
      if (!(falta > 0 && falta <= VENTANA_MS)) continue;
      if (await recordarALaPersona(r)) {
        await guardar({ ...r, recordada: new Date().toISOString() });
        enviados++;
      } else fallidos++;
    }
  } catch (e) {
    console.error('No se pudieron enviar los recordatorios', e instanceof Error ? e.message : e);
    return NextResponse.json({ ok: false, enviados, fallidos }, { status: 500 });
  }
  return NextResponse.json({ ok: true, enviados, fallidos });
}
